// Redirect to the German or English version of a page, chosen by the browser's
// first preferred language: German if it starts with "de", otherwise English.
// Usage (classic, synchronous script in <head>):
//   <script src="/js/lang-redirect.js" data-de="/de/privacy/" data-en="/en/privacy/"></script>
(function () {
  var targets = document.currentScript.dataset;
  var n = window.navigator;
  var lang = ((n.languages && n.languages[0]) || n.language || n.userLanguage || '').toLowerCase();
  window.location.replace(lang.indexOf('de') === 0 ? targets.de : targets.en);
})();
