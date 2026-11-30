// Pencil editor for the public site.
// Loads only when someone is signed in to /admin on this browser. It checks with GitHub that this
// account may write to the repository; otherwise it does nothing. Saving writes
// content/site-text.json (texts, numbers, links, lists) or assets/profile.jpg to GitHub, and Netlify
// republishes the site automatically.
(function () {
  "use strict";
  var REPO = "alifourapp/personal-website", BRANCH = "main", FILE = "content/site-text.json", API = "https://api.github.com";
  var token = null;
  try { token = (JSON.parse(localStorage.getItem("decap-cms-user") || "{}") || {}).token; } catch (e) {}
  if (!token) return;
  if (/^(localhost|127\.0\.0\.1|)$/.test(location.hostname) && !window.SITE_EDITOR_TEST) return;

  var LABELS = {
    ar: "بالعربية", en: "بالإنجليزية", ar_t: "العنوان بالعربية", en_t: "العنوان بالإنجليزية",
    ar_o: "الجهة بالعربية", en_o: "الجهة بالإنجليزية", when: "التاريخ", y: "التاريخ", src: "المرجع (يظهر كما هو)",
    url: "الرابط (اختياري)", tags: "الوسوم: كل وسم في سطر"
  };
  var LIST_NAMES = { SKILLS: "المهارات", TIMELINE: "الخبرة", PUBS: "الأبحاث المنشورة", CERTS: "الشهادات", EVENTS: "المؤتمرات والمسابقات" };
  var ARRAY_LABELS = { ar: "النقاط بالعربية: كل نقطة في سطر", en: "النقاط بالإنجليزية: كل نقطة في سطر" };

  // ---------- GitHub ----------
  function gh(path, opt) {
    opt = opt || {};
    opt.headers = Object.assign({ Authorization: "token " + token, Accept: "application/vnd.github+json" }, opt.headers || {});
    return fetch(API + path, opt);
  }
  function b64encode(str) { return btoa(unescape(encodeURIComponent(str))); }
  function b64decode(b64) { return decodeURIComponent(escape(atob(b64.replace(/\s/g, "")))); }
  function getFile(path) {
    return gh("/repos/" + REPO + "/contents/" + path + "?ref=" + BRANCH + "&t=" + Date.now(), { cache: "no-store" }).then(function (r) {
      if (r.status === 404) return { sha: null, text: null };
      if (!r.ok) throw new Error("GitHub " + r.status);
      return r.json().then(function (d) { return { sha: d.sha, text: d.content ? b64decode(d.content) : null }; });
    });
  }
  function putFile(path, base64, sha, message) {
    var body = { message: message, content: base64, branch: BRANCH };
    if (sha) body.sha = sha;
    return gh("/repos/" + REPO + "/contents/" + path, { method: "PUT", body: JSON.stringify(body), headers: { "Content-Type": "application/json" } })
      .then(function (r) { if (!r.ok) { var e = new Error("GitHub " + r.status); e.status = r.status; throw e; } return r.json(); });
  }
  var state = null; // latest site-text.json content
  function loadState() {
    return getFile(FILE).then(function (f) { var d = {}; try { d = f.text ? JSON.parse(f.text) : {}; } catch (e) {} state = d; return d; });
  }
  // read the latest file, change it, write it back (retry once if someone saved in between)
  function commit(mutate, message, retried) {
    return getFile(FILE).then(function (f) {
      var d = {}; try { d = f.text ? JSON.parse(f.text) : {}; } catch (e) {}
      mutate(d);
      return putFile(FILE, b64encode(JSON.stringify(d, null, 1) + "\n"), f.sha, message).then(function () { state = d; return d; });
    }).catch(function (e) { if (!retried && (e.status === 409 || e.status === 422)) return commit(mutate, message, true); throw e; });
  }

  // ---------- apply saved content to the page ----------
  function applyAll(d) {
    var T = d.text || {}, N = d.num || {}, L = d.links || {};
    Object.keys(T).forEach(function (k) { ["ar", "en"].forEach(function (l) { if (typeof T[k][l] === "string") document.querySelectorAll('[data-t="' + k + '"].' + l).forEach(function (el) { el.innerHTML = T[k][l]; }); }); });
    Object.keys(N).forEach(function (k) { document.querySelectorAll('[data-n="' + k + '"]').forEach(function (el) { el.dataset.to = N[k]; el.textContent = N[k]; }); });
    Object.keys(L).forEach(function (k) { document.querySelectorAll('[data-l="' + k + '"]').forEach(function (el) { if (L[k].href) el.href = L[k].href; }); });
    if (d.lists && window.SITE_API) Object.keys(d.lists).forEach(function (n) { if (Array.isArray(d.lists[n])) window.SITE_API.setList(n, d.lists[n]); });
    if (d.img_version) document.querySelectorAll('img[data-img="profile"]').forEach(function (el) { el.src = "assets/profile.jpg?v=" + d.img_version; });
  }

  // ---------- small helpers ----------
  function el(html) { var t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function clean(html) { // keep simple formatting, drop anything risky
    var t = document.createElement("template"); t.innerHTML = html;
    t.content.querySelectorAll("script,style,iframe,object,embed,link,meta").forEach(function (n) { n.remove(); });
    t.content.querySelectorAll("*").forEach(function (n) {
      [].slice.call(n.attributes).forEach(function (a) {
        if (/^on/i.test(a.name) || (/^(href|src)$/i.test(a.name) && /^\s*javascript:/i.test(a.value)) || a.name === "contenteditable") n.removeAttribute(a.name);
      });
    });
    return t.innerHTML.replace(/&nbsp;/g, " ").replace(/(<br>\s*)+$/, "").trim();
  }
  var toastTimer;
  function toast(msg, kind) {
    var t = document.getElementById("se-toast");
    if (!t) { t = el('<div id="se-toast" role="status"></div>'); document.body.appendChild(t); }
    t.className = "show " + (kind || ""); t.textContent = msg;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.className = ""; }, kind === "err" ? 7000 : 4500);
  }

  // ---------- styles ----------
  var css = '' +
    '#se-bar{position:fixed;z-index:2147483000;inset-inline-start:18px;bottom:18px;display:flex;gap:8px;align-items:center;font-family:"IBM Plex Sans Arabic",system-ui,sans-serif}' +
    '#se-bar button{display:inline-flex;align-items:center;gap:8px;border:0;border-radius:999px;padding:11px 18px;font:600 14px "IBM Plex Sans Arabic",system-ui,sans-serif;cursor:pointer;box-shadow:0 10px 28px rgba(20,27,43,.25);transition:transform .2s}' +
    '#se-bar button:hover{transform:translateY(-2px)}' +
    '#se-toggle{background:#1E4FA0;color:#fff} body.se-on #se-toggle{background:#0f2a57}' +
    '#se-bar svg{width:17px;height:17px}' +
    'body.se-on [data-t],body.se-on [data-n],body.se-on [data-l],body.se-on img[data-img],body.se-on [data-list]{outline:1.5px dashed rgba(62,143,196,.55);outline-offset:3px;border-radius:6px;cursor:pointer}' +
    'body.se-on [data-t]:hover,body.se-on [data-n]:hover,body.se-on [data-l]:hover,body.se-on img[data-img]:hover,body.se-on [data-list]:hover{outline:2px solid #3E8FC4;background-color:rgba(62,143,196,.08)}' +
    'body.se-on header.nav [data-t],body.se-on header.nav [data-l]{outline:none!important;background:none!important;cursor:inherit}' +
    '#se-pen{position:fixed;z-index:2147483001;width:30px;height:30px;border-radius:50%;background:#1E4FA0;color:#fff;display:none;place-items:center;box-shadow:0 6px 16px rgba(30,79,160,.45);pointer-events:none;transition:top .12s,left .12s}' +
    '#se-pen svg{width:15px;height:15px} body.se-on #se-pen.show{display:grid}' +
    '#se-modal{position:fixed;inset:0;z-index:2147483002;display:none;align-items:center;justify-content:center;background:rgba(10,15,26,.55);backdrop-filter:blur(4px);padding:16px}' +
    '#se-modal.show{display:flex}' +
    '#se-card{width:min(640px,100%);max-height:90vh;overflow:auto;background:#fff;color:#141B2B;border-radius:20px;padding:22px 22px 18px;box-shadow:0 30px 80px rgba(0,0,0,.35);font-family:"IBM Plex Sans Arabic",system-ui,sans-serif;direction:rtl;text-align:right}' +
    'html[data-theme="dark"] #se-card{background:#141C2C;color:#E6EBF4}' +
    '#se-card h3{margin:0 0 4px;font-size:19px} #se-card .se-sub{margin:0 0 16px;color:#5A6782;font-size:13px}' +
    '#se-card label{display:block;font-weight:600;font-size:13.5px;margin:12px 0 6px}' +
    '#se-card .se-f{width:100%;box-sizing:border-box;border:1.5px solid #DDE4EE;border-radius:12px;padding:10px 12px;font:15px/1.8 "IBM Plex Sans Arabic","IBM Plex Sans",system-ui,sans-serif;background:#F6F8FC;color:inherit;min-height:44px;outline:none}' +
    'html[data-theme="dark"] #se-card .se-f{background:#0F1726;border-color:#2E3C57}' +
    '#se-card .se-f:focus{border-color:#1E4FA0;box-shadow:0 0 0 4px rgba(30,79,160,.14)}' +
    '#se-card textarea.se-f{min-height:90px;resize:vertical} #se-card [contenteditable].se-f{min-height:60px}' +
    '#se-card .se-img{display:flex;gap:14px;align-items:center} #se-card .se-img img{width:96px;height:96px;object-fit:cover;border-radius:14px}' +
    '#se-card .se-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px;align-items:center}' +
    '#se-card .se-actions button{border:0;border-radius:999px;padding:10px 18px;font:600 14px "IBM Plex Sans Arabic",system-ui,sans-serif;cursor:pointer}' +
    '#se-card .se-save{background:#1E4FA0;color:#fff} #se-card .se-cancel{background:#E6EEF9;color:#1E4FA0}' +
    '#se-card .se-del{background:#FCEDEB;color:#C0392B;margin-inline-start:auto} #se-card .se-add{background:#E5F5EC;color:#1A7F45}' +
    '#se-card button:disabled{opacity:.6;cursor:wait}' +
    '#se-toast{position:fixed;z-index:2147483003;left:50%;bottom:24px;transform:translate(-50%,20px);opacity:0;pointer-events:none;background:#141B2B;color:#fff;padding:12px 20px;border-radius:14px;font:500 14px "IBM Plex Sans Arabic",system-ui,sans-serif;transition:.25s;max-width:90vw;text-align:center}' +
    '#se-toast.show{opacity:1;transform:translate(-50%,0)} #se-toast.ok{background:#1A7F45} #se-toast.err{background:#C0392B}' +
    '@media (max-width:600px){#se-bar{inset-inline-start:12px;bottom:12px}#se-bar button{padding:10px 14px}}';

  var PEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';

  // ---------- modal ----------
  var modal, card, onSave;
  function openModal(title, sub, bodyHtml, save, extra) {
    card.innerHTML = '<h3>' + esc(title) + '</h3><p class="se-sub">' + esc(sub) + '</p><div class="se-body">' + bodyHtml + '</div>' +
      '<div class="se-actions"><button type="button" class="se-save">حفظ ونشر</button><button type="button" class="se-cancel">إلغاء</button>' + (extra || "") + '</div>';
    onSave = save;
    modal.classList.add("show");
    card.querySelector(".se-cancel").onclick = closeModal;
    card.querySelector(".se-save").onclick = function () { run(save); };
    var f = card.querySelector(".se-f"); if (f) setTimeout(function () { f.focus(); }, 50);
  }
  function closeModal() { modal.classList.remove("show"); card.innerHTML = ""; }
  function run(fn) {
    var btns = card.querySelectorAll("button"); btns.forEach(function (b) { b.disabled = true; });
    var s = card.querySelector(".se-save"); if (s) s.textContent = "جارٍ الحفظ…";
    Promise.resolve().then(fn).then(function () {
      closeModal(); toast("تم الحفظ. يظهر التعديل للزوار خلال دقيقة تقريبًا.", "ok");
    }).catch(function (e) {
      btns.forEach(function (b) { b.disabled = false; }); if (s) s.textContent = "حفظ ونشر";
      toast(e && e.status === 401 ? "انتهت جلسة الدخول. سجّل الدخول من /admin ثم حاول مجددًا." : "تعذّر الحفظ (" + (e && e.message || e) + "). لم يتغير شيء.", "err");
    });
  }

  // ---------- editors ----------
  function editText(key) {
    var ar = document.querySelector('[data-t="' + key + '"].ar'), en = document.querySelector('[data-t="' + key + '"].en');
    openModal("تعديل النص", "اكتب النسختين. يمكنك استخدام Ctrl+B للخط العريض.",
      '<label>بالعربية</label><div class="se-f" contenteditable="true" dir="rtl" id="se-ar">' + (ar ? ar.innerHTML : "") + '</div>' +
      '<label>بالإنجليزية</label><div class="se-f" contenteditable="true" dir="ltr" style="text-align:left" id="se-en">' + (en ? en.innerHTML : "") + '</div>',
      function () {
        var v = { ar: clean(card.querySelector("#se-ar").innerHTML), en: clean(card.querySelector("#se-en").innerHTML) };
        return commit(function (d) { d.text = d.text || {}; d.text[key] = v; }, "تعديل نص في الموقع (" + key + ")").then(applyAll);
      });
  }
  function editNum(key) {
    var n = document.querySelector('[data-n="' + key + '"]');
    openModal("تعديل الرقم", "الرقم الذي يظهر في بطاقة الإحصاءات.",
      '<label>الرقم</label><input class="se-f" id="se-num" type="number" min="0" dir="ltr" value="' + esc(n ? n.dataset.to : "") + '">',
      function () {
        var v = String(parseInt(card.querySelector("#se-num").value, 10));
        if (v === "NaN") throw new Error("اكتب رقمًا صحيحًا");
        return commit(function (d) { d.num = d.num || {}; d.num[key] = v; }, "تعديل رقم في الموقع (" + key + ")").then(applyAll);
      });
  }
  function editLink(key) {
    var a = document.querySelector('[data-l="' + key + '"]');
    openModal("تعديل الرابط", "انسخ الرابط كاملًا، مثل https://linkedin.com/in/…",
      '<label>الرابط</label><input class="se-f" id="se-href" dir="ltr" value="' + esc(a ? a.getAttribute("href") : "") + '">',
      function () {
        var v = card.querySelector("#se-href").value.trim();
        if (!/^(https?:\/\/|mailto:)/i.test(v)) throw new Error("الرابط يجب أن يبدأ بـ https:// أو mailto:");
        return commit(function (d) { d.links = d.links || {}; d.links[key] = { href: v }; }, "تعديل رابط في الموقع (" + key + ")").then(applyAll);
      });
  }
  function editImage() {
    var cur = document.querySelector('img[data-img="profile"]');
    openModal("تغيير الصورة الشخصية", "تتغير الصورة في كل أماكنها في الموقع. الأفضل صورة عمودية واضحة.",
      '<div class="se-img"><img id="se-prev" src="' + esc(cur ? cur.src : "") + '" alt=""><div><input type="file" id="se-file" accept="image/*"></div></div>',
      function () {
        var f = card.querySelector("#se-file").files[0];
        if (!f) throw new Error("اختر صورة أولًا");
        return toJpeg(f, 1600).then(function (b64) {
          return getFile("assets/profile.jpg").then(function (old) { return putFile("assets/profile.jpg", b64, old.sha, "تغيير الصورة الشخصية"); });
        }).then(function () {
          var v = Date.now();
          return commit(function (d) { d.img_version = v; }, "تحديث رقم نسخة الصورة").then(applyAll);
        });
      });
    card.querySelector("#se-file").onchange = function (e) { var f = e.target.files[0]; if (f) card.querySelector("#se-prev").src = URL.createObjectURL(f); };
  }
  function toJpeg(file, max) {
    return new Promise(function (res, rej) {
      var img = new Image(); img.onload = function () {
        var s = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas");
        c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        res(c.toDataURL("image/jpeg", 0.9).split(",")[1]);
      }; img.onerror = function () { rej(new Error("الملف ليس صورة")); }; img.src = URL.createObjectURL(file);
    });
  }
  function editListItem(name, i) {
    var list = window.SITE_API.lists()[name], item = list[i];
    if (!item) return;
    var keys = Object.keys(item).filter(function (k) { return k !== "i"; });
    var html = keys.map(function (k) {
      var v = item[k], lab = Array.isArray(v) ? (ARRAY_LABELS[k] || LABELS[k] || k) : (LABELS[k] || k);
      var dir = /^en|^src$|^url$|^when$|^y$/.test(k) ? "ltr" : "rtl";
      if (Array.isArray(v)) return '<label>' + esc(lab) + '</label><textarea class="se-f" data-k="' + k + '" data-arr="1" dir="' + dir + '">' + esc(v.join("\n")) + '</textarea>';
      var long = String(v || "").length > 70 || k === "ar" || k === "en";
      return '<label>' + esc(lab) + '</label>' + (long ? '<textarea class="se-f" data-k="' + k + '" dir="' + dir + '">' + esc(v) + '</textarea>' : '<input class="se-f" data-k="' + k + '" dir="' + dir + '" value="' + esc(v) + '">');
    }).join("");
    function read() {
      var o = Object.assign({}, item);
      card.querySelectorAll("[data-k]").forEach(function (f) {
        var k = f.getAttribute("data-k");
        o[k] = f.getAttribute("data-arr") ? f.value.split("\n").map(function (x) { return x.trim(); }).filter(Boolean) : f.value.trim();
      });
      return o;
    }
    function save(newList, msg) {
      return commit(function (d) { d.lists = d.lists || {}; d.lists[name] = newList; }, msg).then(applyAll);
    }
    openModal("تعديل: " + (LIST_NAMES[name] || name), "العنصر رقم " + (i + 1) + " من " + list.length + ".", html,
      function () { var n = list.slice(); n[i] = read(); return save(n, "تعديل " + (LIST_NAMES[name] || name)); },
      '<button type="button" class="se-add">＋ إضافة عنصر جديد بعده</button><button type="button" class="se-del">حذف هذا العنصر</button>');
    card.querySelector(".se-del").onclick = function () {
      if (!confirm("حذف هذا العنصر من الموقع؟")) return;
      run(function () { var n = list.slice(); n.splice(i, 1); return save(n, "حذف عنصر من " + (LIST_NAMES[name] || name)); });
    };
    card.querySelector(".se-add").onclick = function () {
      var blank = {}; Object.keys(item).forEach(function (k) { blank[k] = k === "i" ? item.i : (Array.isArray(item[k]) ? [] : ""); });
      var n = list.slice(); n.splice(i + 1, 0, blank);
      window.SITE_API.setList(name, n); // show it, then open it for editing
      closeModal(); editListItem(name, i + 1);
      card.querySelector(".se-sub").textContent = "عنصر جديد. املأ الحقول ثم اضغط حفظ ونشر، أو إلغاء.";
      card.querySelector(".se-cancel").onclick = function () { window.SITE_API.setList(name, list); closeModal(); };
    };
  }

  // ---------- edit mode ----------
  var SEL = "[data-list],[data-t],[data-n],[data-l],img[data-img]";
  function targetOf(node) { var t = node && node.closest ? node.closest(SEL) : null; return t && !t.closest("header.nav, #se-bar, #se-modal") ? t : null; } // the top menu stays clickable so you can move between pages
  function openFor(t) {
    if (t.hasAttribute("data-list")) return editListItem(t.getAttribute("data-list"), +t.getAttribute("data-i"));
    if (t.hasAttribute("data-img")) return editImage();
    if (t.hasAttribute("data-n")) return editNum(t.getAttribute("data-n"));
    if (t.hasAttribute("data-l")) return editLink(t.getAttribute("data-l"));
    return editText(t.getAttribute("data-t"));
  }
  function setMode(on) {
    document.body.classList.toggle("se-on", on);
    sessionStorage.setItem("se-on", on ? "1" : "");
    var b = document.getElementById("se-toggle");
    b.innerHTML = on ? PEN + "إنهاء التعديل" : PEN + "تعديل الموقع";
    if (on) toast("اضغط على أي نص أو صورة محاطة بإطار لتعديلها. المشاريع والمقالات تُعدّل من صفحة الأدمن.");
  }

  function start() {
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var bar = el('<div id="se-bar"><button type="button" id="se-toggle"></button></div>');
    document.body.appendChild(bar);
    modal = el('<div id="se-modal"><div id="se-card" role="dialog" aria-modal="true"></div></div>'); document.body.appendChild(modal);
    card = modal.firstChild;
    modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && modal.classList.contains("show")) closeModal(); });
    var pen = el('<div id="se-pen">' + PEN + '</div>'); document.body.appendChild(pen);
    document.getElementById("se-toggle").onclick = function () { setMode(!document.body.classList.contains("se-on")); };
    document.addEventListener("mouseover", function (e) {
      var t = document.body.classList.contains("se-on") && targetOf(e.target);
      if (!t || modal.contains(t)) { pen.classList.remove("show"); return; }
      var r = t.getBoundingClientRect();
      pen.style.top = Math.max(4, r.top - 14) + "px";
      pen.style.left = (document.dir === "rtl" || document.documentElement.dir === "rtl" ? r.left - 14 : r.right - 16) + "px";
      pen.classList.add("show");
    });
    // in edit mode a click edits instead of following the link
    document.addEventListener("click", function (e) {
      if (!document.body.classList.contains("se-on") || modal.contains(e.target) || bar.contains(e.target)) return;
      var t = targetOf(e.target);
      if (!t) return;
      e.preventDefault(); e.stopPropagation();
      openFor(t);
    }, true);
    setMode(sessionStorage.getItem("se-on") === "1" || /[?&]edit=1/.test(location.search));
    loadState().then(applyAll).catch(function () {});
  }

  // only someone who can write to the repository gets the editor
  var cached = sessionStorage.getItem("se-can");
  (cached ? Promise.resolve(cached === "1") : gh("/repos/" + REPO).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    var ok = !!(d && d.permissions && d.permissions.push); sessionStorage.setItem("se-can", ok ? "1" : "0"); return ok;
  })).then(function (ok) {
    if (!ok) return;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  }).catch(function () {});
})();
