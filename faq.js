/* FAQ card and receipt button labels in five languages.
   Reads the language picker (#langSel); does not touch the main script. */
(function () {
  var L = {
    en: { faqTitle: 'Frequently asked questions', dl: 'Download receipt (PNG)', pr: 'Print / Save as PDF', q: [
      ['What is a Property ID?', 'A Property ID is the number that identifies your house in the tax records. You can usually find it on your last tax receipt or on the demand notice. In this demo, use any ID from HT-1001 to HT-1120.'],
      ['What do I need to pay online?', 'Your Property ID and one way to pay: a UPI app, a debit or credit card, or net banking. Keep your last tax receipt nearby.'],
      ['What is the household code?', 'A short code (for example H07) given for the survey. Entering it links your trial time to your survey answers. It is optional and is not used for anything else.'],
      ['Is real money charged?', 'No. This is a demo with sample data. No payment is made and the receipt is not valid.'],
      ['I cannot find my Property ID.', 'Look at an earlier tax receipt or notice, or ask at the ward office or the person who usually pays the tax.']
    ] },
    hi: { faqTitle: 'अक्सर पूछे जाने वाले प्रश्न', dl: 'रसीद डाउनलोड करें (PNG)', pr: 'प्रिंट / PDF सेव करें', q: [
      ['प्रॉपर्टी आईडी क्या है?', 'प्रॉपर्टी आईडी वह नंबर है जो टैक्स रिकॉर्ड में आपके घर की पहचान करता है। यह आमतौर पर आपकी पिछली टैक्स रसीद या मांग नोटिस पर मिलता है। इस डेमो में HT-1001 से HT-1120 तक कोई भी आईडी इस्तेमाल करें।'],
      ['ऑनलाइन भुगतान के लिए क्या चाहिए?', 'आपकी प्रॉपर्टी आईडी और भुगतान का एक तरीका: UPI ऐप, डेबिट या क्रेडिट कार्ड, या नेट बैंकिंग। पिछली टैक्स रसीद पास रखें।'],
      ['हाउसहोल्ड कोड क्या है?', 'सर्वे के लिए दिया गया छोटा कोड (जैसे H07)। इसे डालने से आपका ट्रायल समय आपके सर्वे उत्तरों से जुड़ जाता है। यह वैकल्पिक है और किसी और काम में नहीं आता।'],
      ['क्या असली पैसे कटेंगे?', 'नहीं। यह नमूना डेटा वाला डेमो है। कोई भुगतान नहीं होता और रसीद मान्य नहीं है।'],
      ['मुझे अपनी प्रॉपर्टी आईडी नहीं मिल रही।', 'पुरानी टैक्स रसीद या नोटिस देखें, या वार्ड कार्यालय में या घर का टैक्स भरने वाले व्यक्ति से पूछें।']
    ] },
    kn: { faqTitle: 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು', dl: 'ರಸೀದಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ (PNG)', pr: 'ಪ್ರಿಂಟ್ / PDF ಉಳಿಸಿ', q: [
      ['ಪ್ರಾಪರ್ಟಿ ಐಡಿ ಎಂದರೇನು?', 'ಪ್ರಾಪರ್ಟಿ ಐಡಿ ಎಂದರೆ ತೆರಿಗೆ ದಾಖಲೆಗಳಲ್ಲಿ ನಿಮ್ಮ ಮನೆಯನ್ನು ಗುರುತಿಸುವ ಸಂಖ್ಯೆ. ಇದು ಸಾಮಾನ್ಯವಾಗಿ ನಿಮ್ಮ ಹಿಂದಿನ ತೆರಿಗೆ ರಸೀದಿ ಅಥವಾ ಬೇಡಿಕೆ ನೋಟಿಸ್‌ನಲ್ಲಿ ಇರುತ್ತದೆ. ಈ ಡೆಮೊದಲ್ಲಿ HT-1001 ರಿಂದ HT-1120 ರ ವರೆಗಿನ ಯಾವುದೇ ಐಡಿ ಬಳಸಿ.'],
      ['ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಪಾವತಿಸಲು ಏನು ಬೇಕು?', 'ನಿಮ್ಮ ಪ್ರಾಪರ್ಟಿ ಐಡಿ ಮತ್ತು ಪಾವತಿಯ ಒಂದು ವಿಧಾನ: UPI ಆ್ಯಪ್, ಡೆಬಿಟ್ ಅಥವಾ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್, ಅಥವಾ ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್. ಹಿಂದಿನ ತೆರಿಗೆ ರಸೀದಿ ಹತ್ತಿರ ಇಟ್ಟುಕೊಳ್ಳಿ.'],
      ['ಮನೆ ಕೋಡ್ ಎಂದರೇನು?', 'ಸಮೀಕ್ಷೆಗಾಗಿ ನೀಡಿದ ಚಿಕ್ಕ ಕೋಡ್ (ಉದಾ. H07). ಇದನ್ನು ನಮೂದಿಸಿದರೆ ನಿಮ್ಮ ಪ್ರಯೋಗದ ಸಮಯ ನಿಮ್ಮ ಸಮೀಕ್ಷೆಯ ಉತ್ತರಗಳಿಗೆ ಜೋಡಿಸಲ್ಪಡುತ್ತದೆ. ಇದು ಐಚ್ಛಿಕ, ಬೇರೆ ಯಾವುದಕ್ಕೂ ಬಳಕೆಯಾಗುವುದಿಲ್ಲ.'],
      ['ನಿಜವಾದ ಹಣ ಕಡಿತವಾಗುತ್ತದೆಯೇ?', 'ಇಲ್ಲ. ಇದು ಮಾದರಿ ಡೇಟಾ ಇರುವ ಡೆಮೊ. ಯಾವುದೇ ಪಾವತಿ ನಡೆಯುವುದಿಲ್ಲ ಮತ್ತು ರಸೀದಿ ಮಾನ್ಯವಲ್ಲ.'],
      ['ನನ್ನ ಪ್ರಾಪರ್ಟಿ ಐಡಿ ಸಿಗುತ್ತಿಲ್ಲ.', 'ಹಿಂದಿನ ತೆರಿಗೆ ರಸೀದಿ ಅಥವಾ ನೋಟಿಸ್ ನೋಡಿ, ಅಥವಾ ವಾರ್ಡ್ ಕಚೇರಿಯಲ್ಲಿ ಅಥವಾ ಸಾಮಾನ್ಯವಾಗಿ ತೆರಿಗೆ ಪಾವತಿಸುವವರಲ್ಲಿ ಕೇಳಿ.']
    ] },
    te: { faqTitle: 'తరచుగా అడిగే ప్రశ్నలు', dl: 'రసీదు డౌన్‌లోడ్ (PNG)', pr: 'ప్రింట్ / PDF సేవ్', q: [
      ['ప్రాపర్టీ ఐడీ అంటే ఏమిటి?', 'ప్రాపర్టీ ఐడీ అంటే పన్ను రికార్డుల్లో మీ ఇంటిని గుర్తించే నంబర్. ఇది సాధారణంగా మీ గత పన్ను రసీదు లేదా డిమాండ్ నోటీసుపై ఉంటుంది. ఈ డెమోలో HT-1001 నుండి HT-1120 వరకు ఏ ఐడీ అయినా వాడవచ్చు.'],
      ['ఆన్‌లైన్‌లో చెల్లించడానికి ఏమి కావాలి?', 'మీ ప్రాపర్టీ ఐడీ మరియు ఒక చెల్లింపు పద్ధతి: UPI యాప్, డెబిట్ లేదా క్రెడిట్ కార్డ్, లేదా నెట్ బ్యాంకింగ్. గత పన్ను రసీదును దగ్గర ఉంచుకోండి.'],
      ['హౌస్‌హోల్డ్ కోడ్ అంటే ఏమిటి?', 'సర్వే కోసం ఇచ్చిన చిన్న కోడ్ (ఉదా. H07). దీన్ని నమోదు చేస్తే మీ ట్రయల్ సమయం మీ సర్వే సమాధానాలతో అనుసంధానమవుతుంది. ఇది ఐచ్ఛికం, మరే ఇతర పనికీ వాడరు.'],
      ['నిజమైన డబ్బు కట్ అవుతుందా?', 'లేదు. ఇది నమూనా డేటాతో ఉన్న డెమో. ఎటువంటి చెల్లింపు జరగదు, రసీదు చెల్లదు.'],
      ['నా ప్రాపర్టీ ఐడీ దొరకడం లేదు.', 'గత పన్ను రసీదు లేదా నోటీసు చూడండి, లేదా వార్డ్ కార్యాలయంలో లేదా సాధారణంగా పన్ను కట్టే వారిని అడగండి.']
    ] },
    ml: { faqTitle: 'പതിവ് ചോദ്യങ്ങൾ', dl: 'രസീത് ഡൗൺലോഡ് (PNG)', pr: 'പ്രിന്റ് / PDF സേവ്', q: [
      ['പ്രോപ്പർട്ടി ഐഡി എന്നാൽ എന്താണ്?', 'നികുതി രേഖകളിൽ നിങ്ങളുടെ വീട് തിരിച്ചറിയുന്ന നമ്പറാണ് പ്രോപ്പർട്ടി ഐഡി. ഇത് സാധാരണയായി കഴിഞ്ഞ നികുതി രസീതിലോ ഡിമാൻഡ് നോട്ടീസിലോ ഉണ്ടാകും. ഈ ഡെമോയിൽ HT-1001 മുതൽ HT-1120 വരെയുള്ള ഏത് ഐഡിയും ഉപയോഗിക്കാം.'],
      ['ഓൺലൈനായി അടയ്ക്കാൻ എന്താണ് വേണ്ടത്?', 'നിങ്ങളുടെ പ്രോപ്പർട്ടി ഐഡിയും ഒരു പണമടയ്ക്കൽ രീതിയും: UPI ആപ്പ്, ഡെബിറ്റ് അല്ലെങ്കിൽ ക്രെഡിറ്റ് കാർഡ്, അല്ലെങ്കിൽ നെറ്റ് ബാങ്കിംഗ്. കഴിഞ്ഞ നികുതി രസീത് അടുത്ത് വയ്ക്കുക.'],
      ['ഹൗസ്‌ഹോൾഡ് കോഡ് എന്നാൽ എന്താണ്?', 'സർവേയ്ക്കായി നൽകിയ ചെറിയ കോഡ് (ഉദാ. H07). ഇത് നൽകിയാൽ നിങ്ങളുടെ ട്രയൽ സമയം സർവേ ഉത്തരങ്ങളുമായി ബന്ധിപ്പിക്കപ്പെടും. ഇത് ഓപ്ഷണലാണ്, മറ്റൊന്നിനും ഉപയോഗിക്കില്ല.'],
      ['യഥാർത്ഥ പണം ഈടാക്കുമോ?', 'ഇല്ല. ഇത് സാമ്പിൾ ഡാറ്റയുള്ള ഡെമോ ആണ്. പണമടയ്ക്കൽ നടക്കില്ല, രസീത് സാധുവല്ല.'],
      ['എന്റെ പ്രോപ്പർട്ടി ഐഡി കണ്ടെത്താനാകുന്നില്ല.', 'പഴയ നികുതി രസീതോ നോട്ടീസോ നോക്കുക, അല്ലെങ്കിൽ വാർഡ് ഓഫീസിലോ സാധാരണ നികുതി അടയ്ക്കുന്നയാളോടോ ചോദിക്കുക.']
    ] }
  };

  function lang() {
    var s = document.getElementById('langSel');
    return s && L[s.value] ? s.value : 'en';
  }

  function render() {
    var d = L[lang()];
    var nodes = document.querySelectorAll('[data-f]');
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute('data-f');
      if (d[k]) nodes[i].textContent = d[k];
    }
    var list = document.getElementById('faqList');
    if (!list) return;
    list.textContent = '';
    d.q.forEach(function (qa) {
      var det = document.createElement('details');
      var sum = document.createElement('summary');
      var p = document.createElement('p');
      sum.textContent = qa[0];
      p.textContent = qa[1];
      det.appendChild(sum);
      det.appendChild(p);
      list.appendChild(det);
    });
  }

  window.WardFaq = { lang: lang, text: function (k) { return L[lang()][k]; } };
  var sel = document.getElementById('langSel');
  if (sel) sel.addEventListener('change', render);
  render();
})();

/* Load the evidence strip and side panel. */
(function () {
  var s = document.createElement("script");
  s.src = "extras.js";
  document.head.appendChild(s);
})();
