/* Evidence strip, side panel and install support for the demo site.
   Loaded by faq.js. Numbers come from data/findings.json (written by tools/analyze_survey.py).
   Nothing here touches the main script; every new element is marked data-notap so it is not counted as a trial tap. */
(function () {
  var D = { counter: { typical_min: 45 }, trials: { median: 19, n: 24 }, sample: { before_households: 19, after_households: 22, trials: 24 } };

  var L = {
    en: { l1: 'At the counter: about {m} minutes.', l2: 'On this site: {s} seconds.',
      note: 'Counter time is what households told us, with travel and waiting. Site time is the median of {n} trials. Bars are drawn to the same scale.',
      more: 'See what the survey found', shareT: 'Tell a neighbour', shareB: 'Share on WhatsApp',
      shareM: 'You can pay house tax from your phone in about {s} seconds. Try the demo: {u}', inst: 'Install as an app',
      sT: 'Behind the numbers', s1: '{a} households answered the first form', s2: '{b} households answered after the trial', s3: '{n} timed trials' },
    hi: { l1: 'काउंटर पर: लगभग {m} मिनट।', l2: 'इस साइट पर: {s} सेकंड।',
      note: 'काउंटर का समय परिवारों ने बताया है, आने-जाने और इंतज़ार समेत। साइट का समय {n} ट्रायल का मध्य (median) समय है। दोनों पट्टियाँ एक ही पैमाने पर हैं।',
      more: 'सर्वे में क्या मिला देखें', shareT: 'पड़ोसी को बताएं', shareB: 'WhatsApp पर शेयर करें',
      shareM: 'आप फ़ोन से लगभग {s} सेकंड में हाउस टैक्स भर सकते हैं। डेमो देखें: {u}', inst: 'ऐप की तरह इंस्टॉल करें',
      sT: 'आंकड़ों के पीछे', s1: '{a} परिवारों ने पहला फ़ॉर्म भरा', s2: '{b} परिवारों ने ट्रायल के बाद भरा', s3: '{n} समयबद्ध ट्रायल' },
    kn: { l1: 'ಕೌಂಟರ್‌ನಲ್ಲಿ: ಸುಮಾರು {m} ನಿಮಿಷ.', l2: 'ಈ ಸೈಟ್‌ನಲ್ಲಿ: {s} ಸೆಕೆಂಡ್.',
      note: 'ಕೌಂಟರ್ ಸಮಯವನ್ನು ಮನೆಯವರು ತಿಳಿಸಿದ್ದು, ಪ್ರಯಾಣ ಮತ್ತು ಕಾಯುವಿಕೆ ಸೇರಿದೆ. ಸೈಟ್ ಸಮಯ {n} ಪ್ರಯೋಗಗಳ ಮಧ್ಯಮ (median) ಸಮಯ. ಎರಡೂ ಪಟ್ಟಿಗಳು ಒಂದೇ ಮಾಪಕದಲ್ಲಿವೆ.',
      more: 'ಸಮೀಕ್ಷೆಯಲ್ಲಿ ಏನು ಸಿಕ್ಕಿತು ನೋಡಿ', shareT: 'ನೆರೆಹೊರೆಯವರಿಗೆ ತಿಳಿಸಿ', shareB: 'WhatsApp ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ',
      shareM: 'ನೀವು ಮೊಬೈಲ್‌ನಿಂದ ಸುಮಾರು {s} ಸೆಕೆಂಡ್‌ನಲ್ಲಿ ಮನೆ ತೆರಿಗೆ ಪಾವತಿಸಬಹುದು. ಡೆಮೊ ನೋಡಿ: {u}', inst: 'ಆ್ಯಪ್‌ನಂತೆ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',
      sT: 'ಅಂಕಿಗಳ ಹಿಂದೆ', s1: '{a} ಮನೆಯವರು ಮೊದಲ ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿದರು', s2: '{b} ಮನೆಯವರು ಪ್ರಯೋಗದ ನಂತರ ಭರ್ತಿ ಮಾಡಿದರು', s3: '{n} ಸಮಯ ಅಳೆದ ಪ್ರಯೋಗಗಳು' },
    te: { l1: 'కౌంటర్ వద్ద: సుమారు {m} నిమిషాలు.', l2: 'ఈ సైట్‌లో: {s} సెకన్లు.',
      note: 'కౌంటర్ సమయం ఇళ్లవారు చెప్పింది, ప్రయాణం మరియు నిరీక్షణతో కలిపి. సైట్ సమయం {n} ట్రయల్స్ మధ్యస్థ (median) సమయం. రెండు బార్లు ఒకే స్కేల్‌లో ఉన్నాయి.',
      more: 'సర్వేలో ఏమి తేలిందో చూడండి', shareT: 'పొరుగువారికి చెప్పండి', shareB: 'WhatsAppలో షేర్ చేయండి',
      shareM: 'మీరు ఫోన్‌తో సుమారు {s} సెకన్లలో ఇంటి పన్ను చెల్లించవచ్చు. డెమో చూడండి: {u}', inst: 'యాప్‌లా ఇన్‌స్టాల్ చేయండి',
      sT: 'సంఖ్యల వెనుక', s1: '{a} ఇళ్లవారు మొదటి ఫారమ్ నింపారు', s2: '{b} ఇళ్లవారు ట్రయల్ తర్వాత నింపారు', s3: '{n} సమయం కొలిచిన ట్రయల్స్' },
    ml: { l1: 'കൗണ്ടറിൽ: ഏകദേശം {m} മിനിറ്റ്.', l2: 'ഈ സൈറ്റിൽ: {s} സെക്കൻഡ്.',
      note: 'കൗണ്ടർ സമയം വീട്ടുകാർ പറഞ്ഞതാണ്, യാത്രയും കാത്തിരിപ്പും ഉൾപ്പെടെ. സൈറ്റ് സമയം {n} ട്രയലുകളുടെ മധ്യമ (median) സമയം. രണ്ട് ബാറുകളും ഒരേ സ്കെയിലിലാണ്.',
      more: 'സർവേയിൽ എന്ത് കണ്ടെത്തി എന്ന് കാണുക', shareT: 'അയൽക്കാരോട് പറയുക', shareB: 'WhatsApp-ൽ ഷെയർ ചെയ്യുക',
      shareM: 'നിങ്ങൾക്ക് ഫോണിൽ നിന്ന് ഏകദേശം {s} സെക്കൻഡിൽ വീട്ടുനികുതി അടയ്ക്കാം. ഡെമോ കാണുക: {u}', inst: 'ആപ്പ് പോലെ ഇൻസ്റ്റാൾ ചെയ്യുക',
      sT: 'കണക്കുകൾക്ക് പിന്നിൽ', s1: '{a} വീട്ടുകാർ ആദ്യ ഫോം പൂരിപ്പിച്ചു', s2: '{b} വീട്ടുകാർ ട്രയലിന് ശേഷം പൂരിപ്പിച്ചു', s3: '{n} സമയം അളന്ന ട്രയലുകൾ' }
  };

  var deferredInstall = null, hero, aside;

  function lang() {
    var s = document.getElementById('langSel');
    return s && L[s.value] ? s.value : 'en';
  }
  function t(key, vars) {
    var str = L[lang()][key] || L.en[key];
    for (var k in vars) str = str.split('{' + k + '}').join(vars[k]);
    return str;
  }
  function r1(n) { return Math.round(n * 10) / 10; }
  function mk(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  function build() {
    var site = document.querySelector('header.site');
    var wrap = document.querySelector('.wrap');
    if (!site || !wrap) return;

    hero = mk('section', 'hero pad');
    hero.setAttribute('aria-label', 'Survey evidence');
    var inner = mk('div', 'inner');
    var lines = mk('p', 'lines');
    lines.appendChild(mk('span', 'counter')); lines.appendChild(mk('span', 'web'));
    var scale = mk('div', 'scale'); scale.setAttribute('aria-hidden', 'true');
    scale.appendChild(mk('i', 'c')); scale.appendChild(mk('i', 'w'));
    var note = mk('p', 'heronote');
    var more = mk('a'); more.href = 'findings.html'; more.setAttribute('data-notap', '');
    var moreP = mk('p'); moreP.appendChild(more);
    inner.appendChild(lines); inner.appendChild(scale); inner.appendChild(note); inner.appendChild(moreP);
    hero.appendChild(inner);
    site.parentNode.insertBefore(hero, site.nextSibling);

    aside = mk('aside', 'aside');
    aside.setAttribute('aria-label', 'More');
    var b1 = mk('div'); b1.appendChild(mk('h3'));
    var wa = mk('a', 'btn'); wa.id = 'waShare'; wa.target = '_blank'; wa.rel = 'noopener'; wa.setAttribute('data-notap', '');
    b1.appendChild(wa);
    var b2 = mk('div'); b2.id = 'installBlock'; b2.hidden = true;
    var ib = mk('button', 'btn ghost'); ib.type = 'button'; ib.id = 'installBtn'; ib.setAttribute('data-notap', '');
    b2.appendChild(ib);
    var b3 = mk('div'); b3.appendChild(mk('h3')); b3.appendChild(mk('ul'));
    aside.appendChild(b1); aside.appendChild(b2); aside.appendChild(b3);
    wrap.appendChild(aside);

    ib.addEventListener('click', function () {
      if (!deferredInstall) return;
      deferredInstall.prompt();
      deferredInstall = null;
      b2.hidden = true;
    });
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredInstall = e; b2.hidden = false; });
    window.addEventListener('appinstalled', function () { b2.hidden = true; });
    render();
  }

  function render() {
    if (!hero) return;
    var m = Math.round(D.counter.typical_min), s = Math.round(D.trials.median);
    var sp = hero.querySelectorAll('.lines span');
    sp[0].textContent = t('l1', { m: m }); sp[1].textContent = t('l2', { s: s });
    hero.querySelector('.scale .w').style.width = Math.max(0.6, 100 * D.trials.median / (D.counter.typical_min * 60)) + '%';
    hero.querySelector('.heronote').textContent = t('note', { n: D.trials.n });
    hero.querySelector('.inner > p:last-child a').textContent = t('more');
    var url = location.origin + location.pathname;
    var wa = document.getElementById('waShare');
    wa.textContent = t('shareB');
    wa.href = 'https://wa.me/?text=' + encodeURIComponent(t('shareM', { s: s, u: url }));
    aside.querySelectorAll('h3')[0].textContent = t('shareT');
    document.getElementById('installBtn').textContent = t('inst');
    aside.querySelectorAll('h3')[1].textContent = t('sT');
    var ul = aside.querySelector('ul'); ul.textContent = '';
    [['s1', { a: D.sample.before_households }], ['s2', { b: D.sample.after_households }], ['s3', { n: D.trials.n }]].forEach(function (x) {
      var li = mk('li'); li.textContent = t(x[0], x[1]); ul.appendChild(li);
    });
  }

  function pwa() {
    var link = document.createElement('link'); link.rel = 'manifest'; link.href = 'manifest.webmanifest'; document.head.appendChild(link);
    if (!document.querySelector('meta[name="theme-color"]')) {
      var m = document.createElement('meta'); m.name = 'theme-color'; m.content = '#12304A'; document.head.appendChild(m);
    }
    if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    }
  }

  function start() {
    build(); pwa();
    var sel = document.getElementById('langSel');
    if (sel) sel.addEventListener('change', render);
  }

  fetch('data/findings.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (d && d.counter && d.trials) {
        D = { counter: d.counter, trials: { median: d.trials.median, n: d.trials.n }, sample: d.sample };
      }
    })
    .catch(function () {})
    .then(start);
})();
