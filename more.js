/* Four helpers added on top of the main page, each in plain JavaScript:
   1. Find my property ID: search the sample records by owner name or house number.
   2. Listen: reads the dues aloud in the chosen language (browser speech, where the phone has the voice).
   3. Share receipt: a ready WhatsApp message with the receipt line.
   4. Text size: three sizes, remembered on this device.
   The main page gives us the records through window.WTD (see the end of index.html). */
(function () {
  var L = {
    en: { fT: 'Don’t know your property ID?', fPh: 'Owner name or house number', fGo: 'Search', fNo: 'No match. Try another spelling.', fUse: 'Use this ID', fMore: 'Showing the first 5 matches. Type more to narrow down.', listen: 'Listen', stop: 'Stop', shareR: 'Share receipt on WhatsApp', shareM: 'House tax paid (demo, not a real payment). Receipt {r}, property {p}, {a}.', size: 'Text size' },
    hi: { fT: 'प्रॉपर्टी आईडी नहीं पता?', fPh: 'मालिक का नाम या मकान नंबर', fGo: 'खोजें', fNo: 'कोई मेल नहीं मिला। दूसरी वर्तनी आज़माएं।', fUse: 'यह आईडी इस्तेमाल करें', fMore: 'पहले 5 मिलान दिखाए गए। और लिखकर छांटें।', listen: 'सुनें', stop: 'रोकें', shareR: 'WhatsApp पर रसीद शेयर करें', shareM: 'हाउस टैक्स जमा (डेमो, असली भुगतान नहीं)। रसीद {r}, प्रॉपर्टी {p}, {a}।', size: 'अक्षर का आकार' },
    kn: { fT: 'ಆಸ್ತಿ ಐಡಿ ಗೊತ್ತಿಲ್ಲವೇ?', fPh: 'ಮಾಲೀಕರ ಹೆಸರು ಅಥವಾ ಮನೆ ಸಂಖ್ಯೆ', fGo: 'ಹುಡುಕಿ', fNo: 'ಹೊಂದಿಕೆ ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ಕಾಗುಣಿತ ಪ್ರಯತ್ನಿಸಿ.', fUse: 'ಈ ಐಡಿ ಬಳಸಿ', fMore: 'ಮೊದಲ 5 ಹೊಂದಿಕೆಗಳು. ಹೆಚ್ಚು ಬರೆದು ಕಿರಿದಾಗಿಸಿ.', listen: 'ಕೇಳಿ', stop: 'ನಿಲ್ಲಿಸಿ', shareR: 'WhatsApp ನಲ್ಲಿ ರಸೀದಿ ಹಂಚಿಕೊಳ್ಳಿ', shareM: 'ಮನೆ ತೆರಿಗೆ ಪಾವತಿ (ಡೆಮೋ, ನಿಜವಾದ ಪಾವತಿ ಅಲ್ಲ). ರಸೀದಿ {r}, ಆಸ್ತಿ {p}, {a}.', size: 'ಅಕ್ಷರ ಗಾತ್ರ' },
    te: { fT: 'ఆస్తి ఐడి తెలియదా?', fPh: 'యజమాని పేరు లేదా ఇంటి నంబర్', fGo: 'వెతకండి', fNo: 'సరిపోలలేదు. మరొక స్పెల్లింగ్ ప్రయత్నించండి.', fUse: 'ఈ ఐడి వాడండి', fMore: 'మొదటి 5 పోలికలు. మరింత వ్రాయండి.', listen: 'వినండి', stop: 'ఆపండి', shareR: 'WhatsAppలో రసీదు షేర్ చేయండి', shareM: 'ఇంటి పన్ను చెల్లించారు (డెమో, నిజమైన చెల్లింపు కాదు). రసీదు {r}, ఆస్తి {p}, {a}.', size: 'అక్షర పరిమాణం' },
    ml: { fT: 'വസ്തു ഐഡി അറിയില്ലേ?', fPh: 'ഉടമയുടെ പേര് അല്ലെങ്കിൽ വീട്ടു നമ്പർ', fGo: 'തിരയുക', fNo: 'പൊരുത്തം കണ്ടെത്തിയില്ല. മറ്റൊരു അക്ഷരവിന്യാസം നോക്കുക.', fUse: 'ഈ ഐഡി ഉപയോഗിക്കുക', fMore: 'ആദ്യ അഞ്ച് പൊരുത്തങ്ങൾ. കൂടുതൽ ടൈപ്പ് ചെയ്യുക.', listen: 'കേൾക്കുക', stop: 'നിർത്തുക', shareR: 'WhatsApp-ൽ രസീദ് ഷെയർ ചെയ്യുക', shareM: 'വീട്ടുനിക്ക് അടച്ചു (ഡെമോ, യഥാർത്ഥ പേയ്മെന്റ് അല്ല). രസീദ് {r}, സ്വത്ത് {p}, {a}.', size: 'അക്ഷര വലിപ്പം' }
  };
  var VOICE = { en: 'en-IN', hi: 'hi-IN', kn: 'kn-IN', te: 'te-IN', ml: 'ml-IN' };
  var SIZES = [100, 115, 130];

  function $(id) { return document.getElementById(id); }
  function lang() { var s = $('langSel'); return s && L[s.value] ? s.value : 'en'; }
  function t(k, v) { var s = L[lang()][k] || L.en[k]; for (var x in v) s = s.split('{' + x + '}').join(v[x]); return s; }
  function mk(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---- 1. find my property ID ---- */
  var fBox, fIn, fOut, fTitle, fBtn;
  function buildFinder() {
    var anchor = $('chips');
    if (!anchor || !window.WTD) return;
    var card = anchor.closest('.card');
    fBox = mk('div', 'finder');
    fTitle = mk('h3', 'finder-t');
    var form = mk('form', 'finder-f'); form.setAttribute('novalidate', '');
    fIn = mk('input'); fIn.type = 'search'; fIn.id = 'finderQ'; fIn.autocomplete = 'off';
    fBtn = mk('button', 'btn ghost'); fBtn.type = 'submit';
    form.appendChild(fIn); form.appendChild(fBtn);
    fOut = mk('div', 'finder-r'); fOut.setAttribute('role', 'status');
    fBox.appendChild(fTitle); fBox.appendChild(form); fBox.appendChild(fOut);
    card.appendChild(fBox);
    form.addEventListener('submit', function (e) { e.preventDefault(); runFinder(); });
    fOut.addEventListener('click', function (e) {
      var b = e.target.closest('[data-use]');
      if (b) { window.WTD.use(b.getAttribute('data-use')); }
    });
  }
  function runFinder() {
    var q = fIn.value.trim().toLowerCase();
    fOut.innerHTML = '';
    if (q.length < 2) return;
    var hits = window.WTD.houses().filter(function (h) {
      return h.owner.toLowerCase().indexOf(q) > -1 || h.addr.toLowerCase().indexOf(q) > -1 || h.id.toLowerCase() === q;
    });
    if (!hits.length) { fOut.appendChild(mk('p', 'note', t('fNo'))); return; }
    hits.slice(0, 5).forEach(function (h) {
      var row = mk('div', 'finder-row');
      var txt = mk('div', 'finder-txt');
      txt.appendChild(mk('b', null, h.owner));
      txt.appendChild(mk('span', 'note', h.addr + ' · ' + h.id));
      var b = mk('button', 'btn small', t('fUse')); b.type = 'button'; b.setAttribute('data-use', h.id);
      row.appendChild(txt); row.appendChild(b); fOut.appendChild(row);
    });
    if (hits.length > 5) fOut.appendChild(mk('p', 'note', t('fMore')));
  }

  /* Pick a voice that really matches the language (for example en-IN for English), because some phones
     speak with the default American voice unless a voice is chosen on purpose. */
  var voices = [];
  function loadVoices() { try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; } }
  function normLang(l) { return String(l || '').replace('_', '-').toLowerCase(); }
  function chosenName() { try { return localStorage.getItem('wtdVoice') || ''; } catch (e) { return ''; } }
  function pickVoice(code) {
    var saved = chosenName(); if (saved) for (var k = 0; k < voices.length; k++) if (voices[k].name === saved && normLang(voices[k].lang).split('-')[0] === normLang(code).split('-')[0]) return voices[k];
    var want = normLang(code), base = want.split('-')[0], i, v;
    for (i = 0; i < voices.length; i++) if (normLang(voices[i].lang) === want) return voices[i];
    for (i = 0; i < voices.length; i++) { v = voices[i]; if (normLang(v.lang).split('-')[0] === base && /india|indian|hindi|kannada|telugu|malayalam|heera|ravi|neerja|prabhat|swara|madhur|sapna|valluvar|gagan|midhun|sobhana|shruti|lekha|veena/i.test(v.name)) return v; }
    for (i = 0; i < voices.length; i++) if (normLang(voices[i].lang).split('-')[0] === base && base !== 'en') return voices[i];
    return null;
  }

  /* ---- 2. listen ---- */
  var lBtn, vSel, speaking = false;
  function fillVoices() {
    if (!vSel) return; loadVoices();
    var base = normLang(VOICE[lang()]).split('-')[0], list = voices.filter(function (v) { return normLang(v.lang).split('-')[0] === base; });
    vSel.innerHTML = '';
    if (!list.length) { var o0 = mk('option', '', 'No ' + VOICE[lang()] + ' voice on this device'); o0.value = ''; vSel.appendChild(o0); return; }
    var cur = pickVoice(VOICE[lang()]);
    list.forEach(function (v) { var o = mk('option', '', v.name + ' (' + v.lang + ')'); o.value = v.name; if (cur && cur.name === v.name) o.selected = true; vSel.appendChild(o); });
  }
  function buildListen() {
    if (!('speechSynthesis' in window)) return;
    loadVoices(); window.speechSynthesis.onvoiceschanged = function () { loadVoices(); fillVoices(); };
    var row = $('go3') && $('go3').parentNode; if (!row) return;
    lBtn = mk('button', 'btn ghost'); lBtn.type = 'button'; lBtn.id = 'listenBtn'; lBtn.setAttribute('data-notap', '');
    row.appendChild(lBtn);
    vSel = mk('select', 'vsel'); vSel.id = 'voiceSel'; vSel.setAttribute('data-notap', ''); vSel.setAttribute('aria-label', 'Voice');
    row.appendChild(vSel);
    vSel.addEventListener('change', function () { try { localStorage.setItem('wtdVoice', vSel.value); } catch (e) {} });
    var ls = $('langSel'); if (ls) ls.addEventListener('change', fillVoices);
    fillVoices();
    lBtn.addEventListener('click', function () {
      var ss = window.speechSynthesis;
      if (speaking) { ss.cancel(); speaking = false; setListenLabel(); return; }
      var parts = [];
      var dl = $('reviewDl');
      if (dl) { var dts = dl.querySelectorAll('dt'), dds = dl.querySelectorAll('dd'); for (var i = 0; i < dts.length; i++) if (i !== 0) parts.push(dts[i].textContent + ': ' + dds[i].textContent); }
      var lab = document.querySelector('[data-i="payable"]');
      parts.push((lab ? lab.textContent : '') + ': ' + $('amt').textContent.replace('₹', '') + ' ₹');
      var u = new SpeechSynthesisUtterance(parts.join('. '));
      u.lang = VOICE[lang()]; u.rate = 0.9;
      loadVoices(); var vo = (vSel && vSel.value) ? voices.filter(function (v) { return v.name === vSel.value; })[0] : pickVoice(VOICE[lang()]); if (vo) { u.voice = vo; u.lang = vo.lang; }
      u.onend = u.onerror = function () { speaking = false; setListenLabel(); };
      speaking = true; setListenLabel(); ss.cancel(); ss.speak(u);
    });
  }
  function setListenLabel() { if (lBtn) lBtn.textContent = (speaking ? '■ ' : '▶ ') + t(speaking ? 'stop' : 'listen'); }

  /* ---- 3. share receipt ---- */
  var sLink;
  function buildShare() {
    var row = $('dlReceipt') && $('dlReceipt').parentNode; if (!row) return;
    sLink = mk('a', 'btn ghost'); sLink.id = 'shareReceipt'; sLink.target = '_blank'; sLink.rel = 'noopener'; sLink.setAttribute('data-notap', '');
    row.appendChild(sLink);
    sLink.addEventListener('click', refreshShare);
    sLink.addEventListener('focus', refreshShare);
    sLink.addEventListener('mouseenter', refreshShare);
  }
  function refreshShare() {
    var dds = document.querySelectorAll('#receiptDl dd');
    if (dds.length < 4) return;
    var msg = t('shareM', { r: dds[0].textContent, p: dds[1].textContent, a: dds[3].textContent });
    sLink.href = 'https://wa.me/?text=' + encodeURIComponent(msg);
  }

  /* ---- 4. text size ---- */
  var zBtn;
  function applySize(i) {
    document.documentElement.style.fontSize = SIZES[i] + '%';
    if (zBtn) zBtn.setAttribute('aria-label', t('size') + ': ' + SIZES[i] + '%');
  }
  function buildSize() {
    var inner = document.querySelector('header.site .inner'); if (!inner) return;
    zBtn = mk('button', 'sizebtn', 'A+'); zBtn.type = 'button'; zBtn.setAttribute('data-notap', '');
    var sel = $('langSel'); inner.insertBefore(zBtn, sel);
    var i = parseInt(safeGet('wtd-size') || '0', 10); if (!(i >= 0 && i < SIZES.length)) i = 0;
    applySize(i);
    zBtn.addEventListener('click', function () { i = (i + 1) % SIZES.length; safeSet('wtd-size', String(i)); applySize(i); });
  }

  function labels() {
    if (fTitle) { fTitle.textContent = t('fT'); fIn.placeholder = t('fPh'); fIn.setAttribute('aria-label', t('fPh')); fBtn.textContent = t('fGo'); if (fOut.children.length) runFinder(); }
    if (lBtn) { if (speaking) { window.speechSynthesis.cancel(); speaking = false; } setListenLabel(); }
    if (sLink) { sLink.textContent = t('shareR'); refreshShare(); }
    if (zBtn) applySize(parseInt(safeGet('wtd-size') || '0', 10) || 0);
  }

  function init() {
    buildFinder(); buildListen(); buildShare(); buildSize(); labels();
    var s = $('langSel'); if (s) s.addEventListener('change', labels);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
