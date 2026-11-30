// Visitor statistics with GoatCounter (free, no cookies, no consent banner needed).
// 1) Create a free account at https://www.goatcounter.com/signup
// 2) Write the code you chose below, between the quotes. Example: if your dashboard is
//    https://alisamir.goatcounter.com then the code is "alisamir".
// Leave it empty ("") to turn statistics off.
window.GOATCOUNTER_CODE = "";

(function () {
  var code = window.GOATCOUNTER_CODE;
  if (!code || window.GOATCOUNTER_NO_TRACK) return;              // the dashboard page reads the code but does not count itself
  if (!/\.netlify\.app$|\.[a-z]{2,}$/.test(location.hostname) || /localhost|claude/.test(location.hostname)) return;

  // The site uses #post-..., #project-... links; turn them into readable page paths for the stats.
  function pagePath() {
    var h = location.hash.replace(/^#/, "");
    if (!h) return "/";
    if (h.indexOf("post-") === 0) return "/blog/" + h.slice(5);
    if (h.indexOf("project-") === 0) return "/projects/" + h.slice(8);
    return "/" + h;
  }
  var last = null;
  function count() {
    var p = pagePath();
    if (p === last || !window.goatcounter || !window.goatcounter.count) return;
    last = p;
    window.goatcounter.count({ path: p, title: document.title });
  }
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://" + code + ".goatcounter.com/count");
  s.setAttribute("data-goatcounter-settings", '{"no_onload": true}');
  s.onload = function () { setTimeout(count, 300); };
  document.head.appendChild(s);
  window.addEventListener("hashchange", function () { setTimeout(count, 300); });
})();
