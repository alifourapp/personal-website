// Small additions around Decap CMS at /admin:
// brand in the top bar, a link to the stats dashboard, your GitHub name and photo,
// and a light/dark switch. Nothing here changes how articles are saved.
(function () {
  // ---- theme: saved choice, otherwise the computer's setting ----
  var KEY = "admin-theme";
  function systemTheme() { return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; }
  function applyTheme(t) { document.documentElement.setAttribute("data-theme", t); }
  applyTheme(localStorage.getItem(KEY) || systemTheme());
  // show articles as cards with their cover image (you can still switch to the list view)
  if (!localStorage.getItem("decap-cms.entries.viewStyle")) localStorage.setItem("decap-cms.entries.viewStyle", "VIEW_STYLE_GRID");
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () { if (!localStorage.getItem(KEY)) applyTheme(systemTheme()); });

  var ICON = {
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
  };

  // ---- GitHub name and photo ----
  var user = null, loading = false;
  function loadUser() {
    if (user || loading) return;
    var raw = localStorage.getItem("decap-cms-user");
    if (!raw) return;
    var s; try { s = JSON.parse(raw); } catch (e) { return; }
    if (s.login && s.avatar_url) { user = s; return; }
    var cached = sessionStorage.getItem("admin-gh-user");
    if (cached) { try { user = JSON.parse(cached); return; } catch (e) {} }
    if (!s.token) return;
    loading = true;
    fetch("https://api.github.com/user", { headers: { Authorization: "token " + s.token, Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        loading = false;
        if (!d || !d.login) return;
        user = { login: d.login, name: d.name || d.login, avatar_url: d.avatar_url };
        sessionStorage.setItem("admin-gh-user", JSON.stringify(user));
        decorate();
      })
      .catch(function () { loading = false; });
  }

  function el(html) { var t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; }

  function themeButton() {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    var b = el('<button type="button" class="ali-theme" title="' + (dark ? "الوضع الفاتح" : "الوضع الداكن") + '">' + (dark ? ICON.sun : ICON.moon) + "</button>");
    b.onclick = function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem(KEY, next); applyTheme(next);
      document.querySelectorAll(".ali-theme").forEach(function (x) { x.replaceWith(themeButton()); });
    };
    return b;
  }

  function decorate() {
    loadUser();
    // brand + dashboard link in the main top bar
    var content = document.querySelector('[class*="-AppHeaderContent"]');
    if (content && !content.querySelector(".ali-brand")) {
      content.insertBefore(el('<a class="ali-brand" href="#/collections/blog"><span class="ali-brand-mark">' + ICON.pen + '</span><span><b>استوديو الكتابة</b><small>مدونة علي سمير صافي</small></span></a>'), content.firstChild);
    }
    // tabs to switch between articles and projects, above the collection header
    var top = document.querySelector('[class*="-CollectionTopContainer"]');
    var cur = (location.hash.match(/collections\/([^/?]+)/) || [])[1] || "blog";
    if (top && top.parentNode) {
      var tabs = top.parentNode.querySelector(".ali-tabs");
      if (!tabs) {
        tabs = el('<nav class="ali-tabs"><a data-c="blog" href="#/collections/blog">' + ICON.pen + '<span>المقالات</span></a><a data-c="projects" href="#/collections/projects">' + ICON.grid + '<span>المشاريع</span></a></nav>');
        top.parentNode.insertBefore(tabs, top);
      }
      tabs.querySelectorAll("a").forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-c") === cur); });
    }
    var nav = document.querySelector('[class*="-AppHeaderNavList"]');
    if (nav && !nav.querySelector(".ali-nav-dash")) {
      var proto = nav.querySelector('[class*="-AppHeaderNavLink"]');
      var a = el('<li><a class="ali-nav-dash ' + (proto ? proto.className.replace(/\S*buttonActive\S*/g, "") : "") + '" href="/admin/dashboard.html">' + ICON.chart + "<span>الإحصاءات</span></a></li>");
      nav.appendChild(a);
      nav.appendChild(el('<li><a class="ali-nav-dash ' + (proto ? proto.className.replace(/\S*buttonActive\S*/g, "") : "") + '" href="/?edit=1" target="_blank" rel="noopener">' + ICON.pen + "<span>تعديل الموقع</span></a></li>"));
    }
    // user chip + theme switch, in the top bar and in the editor toolbar
    document.querySelectorAll('[class*="-SettingsWrapper"]').forEach(function (w) {
      if (!w.querySelector(".ali-theme")) w.insertBefore(themeButton(), w.firstChild);
      if (user && !w.querySelector(".ali-user")) {
        var chip = el('<div class="ali-user" title="' + user.login + '"><span><b></b><small></small></span></div>');
        chip.querySelector("b").textContent = user.name || user.login;
        chip.querySelector("small").textContent = "@" + user.login;
        var dd = w.querySelector('[class*="-AvatarDropdownButton"]');
        var host = dd ? dd.closest('[class*="-StyledWrapper"]') || dd : null;
        if (host && host.parentNode === w) w.insertBefore(chip, host); else w.appendChild(chip);
      }
      if (user) {
        w.classList.add("ali-has-avatar");
        w.querySelectorAll('[class*="-AvatarPlaceholderIcon"]').forEach(function (i) { i.style.backgroundImage = "url('" + user.avatar_url + "')"; });
      }
    });
  }

  window.addEventListener("hashchange", function () { requestAnimationFrame(decorate); });
  var queued = false;
  new MutationObserver(function () {
    if (queued) return; queued = true;
    requestAnimationFrame(function () { queued = false; decorate(); });
    document.querySelectorAll('input[type="text"]:not([dir]), textarea:not([dir]), [contenteditable="true"]:not([dir])')
      .forEach(function (x) { x.setAttribute("dir", "auto"); });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
