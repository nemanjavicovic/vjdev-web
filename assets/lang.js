(function () {
  var KEY = "vjdev-lang";

  function save(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) { /* storage unavailable */ }
  }
  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function detect() {
    var langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || "en"];
    for (var i = 0; i < langs.length; i++) {
      var primary = String(langs[i]).toLowerCase().split("-")[0];
      if (primary === "sr") return "sr";
      if (primary === "en") return "en";
    }
    return "en";
  }

  // Remember the choice when a visitor uses the language switcher.
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("[data-lang-switch]");
    if (a) save(a.getAttribute("hreflang"));
  });

  // Only the root page redirects.
  if (document.documentElement.hasAttribute("data-root")) {
    var s = saved();
    var lang = (s === "en" || s === "sr") ? s : detect();
    location.replace(lang + "/");
  }
})();
