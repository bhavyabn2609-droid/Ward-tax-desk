/* Receipt download (PNG) and print / save as PDF.
   Reads the receipt that the main script already built (#receiptDl, #rTime, #rTaps). */
(function () {
  var dl = document.getElementById('dlReceipt');
  var pr = document.getElementById('prReceipt');
  if (!dl || !pr) return;

  function collect() {
    var rows = [];
    var dts = document.querySelectorAll('#receiptDl dt');
    for (var i = 0; i < dts.length; i++) {
      var dd = dts[i].nextElementSibling;
      rows.push([dts[i].textContent.trim(), dd ? dd.textContent.trim() : '']);
    }
    var t = document.getElementById('rTime'), k = document.getElementById('rTaps');
    if (t) rows.push([t.nextElementSibling ? t.nextElementSibling.textContent.trim() : 'Seconds', t.textContent.trim()]);
    if (k) rows.push([k.nextElementSibling ? k.nextElementSibling.textContent.trim() : 'Taps', k.textContent.trim()]);
    return rows;
  }

  function css(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }

  function wrap(ctx, text, maxW) {
    var words = String(text).split(/\s+/), lines = [], line = '';
    words.forEach(function (w) {
      var test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else { line = test; }
    });
    if (line) lines.push(line);
    return lines.length ? lines : [''];
  }

  function draw() {
    var rows = collect();
    var stampEl = document.querySelector('.receipt .stamp');
    var stamp = stampEl ? stampEl.textContent.trim() : 'Demo receipt · not valid';
    var S = 2, W = 720, pad = 36, labelW = 230, valX = pad + labelW + 16, valW = W - valX - pad;
    var font = '"Inter","Noto Sans Kannada","Noto Sans Devanagari","Noto Sans Telugu","Noto Sans Malayalam",system-ui,sans-serif';
    var c = document.createElement('canvas');
    var ctx = c.getContext('2d');
    ctx.font = '500 18px ' + font;
    var heights = rows.map(function (r) { return Math.max(1, wrap(ctx, r[1], valW).length) * 24 + 20; });
    var H = 96 + 56 + heights.reduce(function (a, b) { return a + b; }, 0) + 70;
    c.width = W * S; c.height = H * S;
    ctx = c.getContext('2d');
    ctx.scale(S, S);
    var brand = css('--brand', '#12304A'), line = css('--line', '#D3DBE2'), muted = css('--muted', '#566673');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = brand; ctx.fillRect(0, 0, W, 96);
    ctx.fillStyle = '#ffffff'; ctx.textBaseline = 'alphabetic';
    ctx.font = '700 28px ' + font; ctx.fillText('Ward Tax Desk', pad, 46);
    ctx.font = '400 16px ' + font; ctx.fillText('Property tax payment portal · demo', pad, 72);
    ctx.fillStyle = '#B3261E'; ctx.font = '700 15px ' + font;
    ctx.fillText(stamp.toUpperCase(), pad, 96 + 36);
    var y = 96 + 56;
    rows.forEach(function (r, i) {
      ctx.strokeStyle = line; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke();
      ctx.fillStyle = muted; ctx.font = '400 16px ' + font;
      wrap(ctx, r[0], labelW).forEach(function (l, j) { ctx.fillText(l, pad, y + 30 + j * 22); });
      ctx.fillStyle = '#16202A'; ctx.font = '500 18px ' + font;
      wrap(ctx, r[1], valW).forEach(function (l, j) { ctx.fillText(l, valX, y + 30 + j * 24); });
      y += heights[i];
    });
    ctx.strokeStyle = line; ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke();
    ctx.fillStyle = muted; ctx.font = '400 14px ' + font;
    ctx.fillText('Generated ' + new Date().toLocaleString(), pad, y + 32);
    ctx.fillText('Sample data. No payment was made. Not a valid receipt.', pad, y + 54);
    ctx.save();
    ctx.translate(W / 2, H / 2 + 40); ctx.rotate(-0.31);
    ctx.globalAlpha = 0.07; ctx.fillStyle = '#16202A'; ctx.textAlign = 'center';
    ctx.font = '700 150px ' + font; ctx.fillText('DEMO', 0, 0);
    ctx.restore();
    ctx.strokeStyle = brand; ctx.lineWidth = 3; ctx.strokeRect(1.5, 1.5, W - 3, H - 3);
    return c;
  }

  dl.addEventListener('click', function () {
    var go = function () {
      var c = draw();
      c.toBlob(function (b) {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(b);
        a.download = 'ward-tax-demo-receipt.png';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
      }, 'image/png');
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
  });

  pr.addEventListener('click', function () {
    document.body.classList.add('printing');
    var done = function () { document.body.classList.remove('printing'); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    window.print();
  });
})();
