/* Reads data/findings.json (written by tools/analyze_survey.py) and draws the page. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function fmt(n) { return (Math.round(n * 10) / 10).toString(); }

  function bars(target, obj, opts) {
    opts = opts || {};
    var keys = opts.order || Object.keys(obj);
    var max = Math.max.apply(null, keys.map(function (k) { return obj[k] || 0; }).concat([1]));
    keys.forEach(function (k) {
      var v = obj[k] || 0;
      var row = el('div', 'bar-row ' + ((opts.cls && opts.cls(k)) || ''));
      var bt = el('span', 'bt'), i = el('i');
      i.style.width = (100 * v / max) + '%';
      bt.appendChild(i);
      row.appendChild(el('span', 'bl', (opts.label && opts.label(k)) || k));
      row.appendChild(bt);
      row.appendChild(el('span', 'bv', v));
      target.appendChild(row);
    });
  }

  function dotRow(label, parts, total) {
    var row = el('div', 'dotrow');
    row.appendChild(el('div', 'dl', label));
    var dots = el('div', 'dots');
    var shown = 0;
    parts.forEach(function (p) {
      for (var i = 0; i < p.n; i++) { dots.appendChild(el('span', 'd ' + p.state)); shown++; }
    });
    for (; shown < total; shown++) dots.appendChild(el('span', 'd no'));
    var yes = parts[0].n;
    dots.appendChild(el('span', 'tot', parts.length > 1 ? parts.map(function (p) { return p.n; }).join(' / ') : yes + ' of ' + total));
    row.appendChild(dots);
    return row;
  }

  function legend(target, items) {
    var l = el('div', 'legend');
    items.forEach(function (s) { l.appendChild(el('span', s[0], s[1])); });
    target.appendChild(l);
  }

  function race(d) {
    var counterMin = d.counter.typical_min, siteS = d.trials.median;
    var total = counterMin * 60, SPEED = 180; // one real second = three minutes
    var box = $('race'); box.hidden = false;
    $('raceNote').textContent = 'One second on screen is three minutes of real time. The counter time (' + fmt(counterMin) +
      ' minutes) is the middle of the 30 to 60 minute band that most households chose. The site time is the median of ' +
      d.trials.n + ' trials. Both bars use the same scale.';
    var cf = $('rcFill'), wf = $('rwFill'), cr = $('rcRead'), wr = $('rwRead'), msg = $('raceMsg'), btn = $('runRace');
    var webPct = Math.max(0.6, 100 * siteS / total);
    var raf = null;
    function render(sim) {
      sim = Math.min(sim, total);
      cf.style.width = (100 * sim / total) + '%';
      cr.textContent = (sim >= total ? fmt(counterMin) : Math.floor(sim / 60)) + ' min';
      var w = Math.min(sim, siteS);
      wf.style.width = (sim <= 0 ? 0 : Math.max(0.6, 100 * w / total)) + '%';
      wr.textContent = (sim >= siteS ? fmt(siteS) : Math.floor(sim)) + ' s';
      msg.textContent = sim >= total ? 'The counter visit is finished.' : sim >= siteS ? 'Payment on the site is finished. The counter visit is still going.' : sim > 0 ? 'Both started together.' : '';
    }
    function run() {
      if (raf) cancelAnimationFrame(raf);
      btn.disabled = true;
      var t0 = null;
      (function step(ts) {
        if (t0 == null) t0 = ts;
        var sim = (ts - t0) / 1000 * SPEED;
        render(sim);
        if (sim < total) raf = requestAnimationFrame(step);
        else { btn.disabled = false; btn.textContent = 'Run it again'; }
      })(performance.now());
    }
    btn.addEventListener('click', run);
    if (reduce) { render(total); btn.hidden = true; }
    else { render(0); setTimeout(run, 900); }
  }

  function draw(d) {
    var s = d.sample, c = d.counter, b = d.before, a = d.after, p = d.paired, t = d.trials;

    $('h1').textContent = c.over_30_n + ' of ' + c.non_online_n + ' responses that did not pay online said paying took more than 30 minutes.';
    $('lede').textContent = 'That time includes travel and waiting. In our trials, the same payment on this site took a median of ' + fmt(t.median) + ' seconds.';
    race(d);

    var facts = $('facts');
    [[s.before_rows, 'responses to the first form'], [s.after_rows, 'responses after the trial'], [s.both, 'household codes in both forms'], [s.trials, 'timed trials']].forEach(function (f) {
      var box = el('div'); box.appendChild(el('dd', null, f[0])); box.appendChild(el('dt', null, f[1])); facts.appendChild(box);
    });
    $('cleaning').textContent = s.before_rows + ' first-form responses came from ' + s.before_codes + ' different household codes, and ' + s.after_rows + ' after-form responses from ' + s.after_codes + '. Every response counts. The same code was often typed by different people, so codes are used only to pair the two forms. ' + (s.test_rows_dropped || 0) + ' test payments were removed from the trial log.';

    var tl = { 'Under 15 min': 'Under 15 min', '15 to 30 min': '15 to 30 min', '30 to 60 min': '30 to 60 min', 'over 1 hour': 'Over 1 hour', 'paid Online': 'Paid online' };
    bars($('bTime'), b.time, { order: ['Under 15 min', '15 to 30 min', '30 to 60 min', 'over 1 hour', 'paid Online'].filter(function (k) { return k in b.time; }),
      label: function (k) { return tl[k] || k; }, cls: function (k) { return k === 'paid Online' ? 'w' : 'c'; } });
    bars($('bHow'), b.how_paid, { cls: function (k) { return k === 'Online' ? 'w' : ''; } });

    $('probNote').textContent = 'Free-text answers from ' + b.problems_n + ' responses, grouped by keyword. One answer can count in more than one group.';
    bars($('bProb'), b.problems);
    bars($('bRem'), b.reminders);

    var ph = $('dPhone'), n = b.smartphone.n;
    legend(ph, [['yes', 'Yes'], ['maybe', 'Maybe'], ['', 'No']]);
    ph.appendChild(dotRow('Has a smartphone with internet', [{ n: b.smartphone.yes, state: 'yes' }], n));
    ph.appendChild(dotRow('Uses UPI', [{ n: b.upi.yes, state: 'yes' }], b.upi.n));
    ph.appendChild(dotRow('Would pay online if shown how', [{ n: b.would_pay.Yes, state: 'yes' }, { n: b.would_pay.Maybe, state: 'maybe' }, { n: b.would_pay.No, state: 'no' }], n));

    $('afterNote').textContent = s.after_rows + ' responses to the second form, after trying the site.';
    $('easeMean').textContent = 'average ' + fmt(a.ease_mean) + ' out of 5';
    var hist = $('hEase'), emax = Math.max.apply(null, Object.keys(a.ease).map(function (k) { return a.ease[k]; }).concat([1]));
    [1, 2, 3, 4, 5].forEach(function (k) {
      var col = el('div', 'col'), v = a.ease[k] || 0, i = el('i');
      i.style.height = (100 * v / emax * 0.78) + '%';
      col.appendChild(el('span', null, v)); col.appendChild(i); col.appendChild(el('small', null, k));
      hist.appendChild(col);
    });
    var u = a.would_use, ut = u.Yes + u.Maybe + u.No;
    $('dUse').appendChild(dotRow('Would use it next time', [{ n: u.Yes, state: 'yes' }, { n: u.Maybe, state: 'maybe' }, { n: u.No, state: 'no' }], ut));
    legend($('dUse'), [['yes', 'Yes'], ['maybe', 'Maybe'], ['', 'No']]);
    bars($('bLang'), a.language);

    $('trialNote').textContent = t.n + ' timed trials. Each dot is one payment.';
    var strip = $('strip'), MAXS = 120, W = strip.clientWidth || 600, stacks = {}, maxStack = 0;
    var dotsEl = [];
    t.seconds.forEach(function (sec) {
      var bin = Math.floor(sec / 4); stacks[bin] = (stacks[bin] || 0) + 1; maxStack = Math.max(maxStack, stacks[bin]);
      var dot = el('span', 'dot');
      dot.style.left = 'calc(' + (100 * Math.min(sec, MAXS) / MAXS) + '% - 7px)';
      dot.style.bottom = ((stacks[bin] - 1) * 16 + 4) + 'px';
      dot.title = fmt(sec) + ' s';
      strip.appendChild(dot);
    });
    strip.style.height = (maxStack * 16 + 44) + 'px';
    var med = el('span', 'med'); med.style.left = (100 * t.median / MAXS) + '%'; strip.appendChild(med);
    var ml = el('span', 'medlab', 'median ' + fmt(t.median) + ' s'); ml.style.left = (100 * t.median / MAXS) + '%'; strip.appendChild(ml);
    [0, 30, 60, 90, 120].forEach(function (x) { var k = el('span', 'tick', x + ' s'); k.style.left = (100 * x / MAXS) + '%'; strip.appendChild(k); });
    var meth = {}, order = Object.keys(t.by_method).sort(function (x, y) { return t.by_method[x].median - t.by_method[y].median; });
    order.forEach(function (k) { meth[k] = t.by_method[k].median; });
    bars($('bMethod'), meth, { cls: function () { return 'w'; }, label: function (k) { return k + ', ' + t.by_method[k].n + ' trials'; } });
    $('slowNote').textContent = 'Average ' + fmt(t.taps_mean) + ' taps per payment. The slowest trial took ' + fmt(t.seconds[t.seconds.length - 1]) + ' seconds; it is shown, and it does not move the median.';

    $('pairNote').textContent = 'Only the ' + p.n + ' household codes that appear in both forms.';
    var pr = $('dPair');
    legend(pr, [['yes', 'Said yes']]);
    pr.appendChild(dotRow('Knew online payment: before the trial', [{ n: p.online.before, state: 'yes' }], p.n));
    pr.appendChild(dotRow('Knew online payment: after the trial', [{ n: p.online.after, state: 'yes' }], p.n));
    pr.appendChild(dotRow('Knew their property ID: before', [{ n: p.pid.before, state: 'yes' }], p.n));
    pr.appendChild(dotRow('Knew their property ID: after', [{ n: p.pid.after, state: 'yes' }], p.n));

    var share = Math.round(100 * u.Yes / ut);
    $('cShare').value = share; $('cMin').value = Math.round(c.typical_min); $('cSec').value = Math.round(t.median);
    function calc() {
      var hh = +$('cHh').value || 0, sh = (+$('cShare').value || 0) / 100, mn = +$('cMin').value || 0, sc = +$('cSec').value || 0;
      var hours = hh * sh * Math.max(0, mn - sc / 60) / 60;
      var out = $('cOut');
      out.textContent = 'About ' + Math.round(hours).toLocaleString('en-IN') + ' hours saved in one payment cycle.';
      var sm = el('small', null, 'That is about ' + Math.round(hours / 8).toLocaleString('en-IN') + ' working days of 8 hours, spent on something other than travelling and queuing.');
      out.appendChild(sm);
    }
    ['cHh', 'cShare', 'cMin', 'cSec'].forEach(function (id) { $(id).addEventListener('input', calc); });
    calc();

    $('gen').textContent = 'Data updated ' + d.generated + '.';
    $('main').hidden = false;
  }

  fetch('data/findings.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(draw)
    .catch(function () { $('h1').textContent = 'Survey results'; $('loadErr').hidden = false; });
})();
