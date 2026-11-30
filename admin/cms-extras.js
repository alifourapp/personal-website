// Extras for the editor at /admin: live article preview styled like the site,
// a "before you publish" checklist, and automatic text direction for Arabic/English.

CMS.registerPreviewStyle("https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap");
CMS.registerPreviewStyle(`
  :root { --ink:#141B2B; --muted:#526079; --accent:#1E4FA0; --line:#dfe5ee; }
  body { margin:0; background:#EDF0F5; color:var(--ink); font-family:"IBM Plex Sans Arabic","IBM Plex Sans",system-ui,sans-serif; }
  .pv { max-width:760px; margin:28px auto; background:#fff; border-radius:20px; overflow:hidden; box-shadow:0 10px 30px rgba(20,27,43,.08); }
  .pv-cover { width:100%; aspect-ratio:16/9; object-fit:cover; display:block; background:#e1e7f0; }
  .pv-in { padding:28px 34px 40px; }
  .pv-meta { color:var(--muted); font-size:14px; display:flex; gap:10px; flex-wrap:wrap; }
  .pv h1 { font-size:32px; line-height:1.35; margin:10px 0 12px; }
  .pv-sum { font-size:18px; color:var(--muted); line-height:1.8; margin:0 0 16px; }
  .pv-tags { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:22px; }
  .pv-tags span { background:#e8eef8; color:var(--accent); border-radius:999px; padding:4px 12px; font-size:13px; font-weight:600; }
  .pv-body { font-size:17px; line-height:1.95; border-top:1px solid var(--line); padding-top:18px; }
  .pv-body h2 { font-size:24px; margin:28px 0 10px; } .pv-body h3 { font-size:20px; }
  .pv-body img { max-width:100%; border-radius:12px; }
  .pv-body blockquote { margin:16px 0; padding:10px 16px; border-inline-start:4px solid var(--accent); background:#f3f6fb; border-radius:8px; }
  .pv-body code { background:#f1f3f7; padding:2px 6px; border-radius:6px; font-size:.9em; }
  .pv-body pre { background:#141B2B; color:#e5eaf3; padding:14px; border-radius:12px; overflow:auto; direction:ltr; }
  .pv-check { max-width:760px; margin:0 auto 28px; background:#fff; border-radius:16px; padding:16px 22px; font-size:14px; box-shadow:0 6px 18px rgba(20,27,43,.06); }
  .pv-check b { display:block; margin-bottom:8px; font-size:15px; }
  .pv-check li { margin:4px 0; list-style:none; }
  .pv-root { min-height:100vh; padding:1px 16px; background:#EDF0F5; }
  .pv-dark { background:#0A0F1A; color:#E6EBF4; --ink:#E6EBF4; --muted:#9AA6BC; --accent:#8DB5F5; --line:#232F46; }
  .pv-dark .pv, .pv-dark .pv-check { background:#141C2C; box-shadow:0 10px 30px rgba(0,0,0,.35); }
  .pv-dark .pv-tags span { background:#18253D; }
  .pv-dark .pv-body blockquote { background:#18253D; } .pv-dark .pv-body code { background:#0F1726; }
  .pv-dark .pv-cover { background:#0F1726; }
  .ok::before { content:"✓ "; color:#1a8a4a; font-weight:700; } .warn::before { content:"! "; color:#c27a00; font-weight:700; }
`, { raw: true });

const AR_RE = /[؀-ۿ]/;

const PostPreview = createClass({
  render() {
    const e = this.props.entry, get = k => e.getIn(["data", k]);
    const title = get("title") || "", summary = get("summary") || "", body = get("body") || "";
    const cover = get("cover"), draft = get("draft") === true;
    const tagsRaw = get("tags"), tags = tagsRaw && tagsRaw.toJS ? tagsRaw.toJS() : (tagsRaw || []);
    const isAr = AR_RE.test(title + body.slice(0, 400)) || (!title && !body);
    const t = (ar, en) => (isAr ? ar : en);
    const words = body.replace(/[#>*_`\[\]()!-]/g, " ").split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.round(words / 200));
    const d = get("date"), dt = d ? new Date(d) : null;
    const dateTxt = dt && !isNaN(dt) ? dt.toLocaleDateString(isAr ? "ar-EG" : "en-GB", { year: "numeric", month: "long", day: "numeric" }) : "";

    const checks = [
      [title.length > 0 && title.length <= 70, t(`طول العنوان ${title.length} حرفًا`, `Title is ${title.length} characters`) + t(" (الأفضل حتى 70)", " (best up to 70)")],
      [summary.length >= 80 && summary.length <= 200, t(`طول الملخص ${summary.length} حرفًا (الأفضل 80 إلى 200)`, `Summary is ${summary.length} characters (best 80 to 200)`)],
      [!!cover, cover ? t("فيه صورة غلاف", "Has a cover image") : t("لا توجد صورة غلاف", "No cover image")],
      [tags.length > 0, t(`عدد الوسوم ${tags.length}`, `${tags.length} tag(s)`)],
      [words >= 150, t(`عدد الكلمات ${words}، ووقت القراءة ${mins} دقيقة`, `${words} words, ${mins} min read`)],
      [!draft, draft ? t("المقال مسودة ولن يظهر في الموقع", "Draft: it will not appear on the site") : t("سيظهر في الموقع بعد النشر", "Will appear on the site after publishing")],
    ];

    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    return h("div", { dir: isAr ? "rtl" : "ltr", lang: isAr ? "ar" : "en", className: "pv-root" + (dark ? " pv-dark" : "") },
      h("div", { className: "pv" },
        cover ? h("img", { className: "pv-cover", src: this.props.getAsset(cover).toString(), alt: "" }) : null,
        h("div", { className: "pv-in" },
          h("div", { className: "pv-meta" }, dateTxt, h("span", null, "·"), t(`قراءة ${mins} د`, `${mins} min read`), draft ? h("span", null, t("· مسودة", "· Draft")) : null),
          h("h1", null, title || t("عنوان المقال", "Post title")),
          summary ? h("p", { className: "pv-sum" }, summary) : null,
          tags.length ? h("div", { className: "pv-tags" }, tags.map((x, i) => h("span", { key: i }, x))) : null,
          h("div", { className: "pv-body" }, this.props.widgetFor("body"))
        )
      ),
      h("div", { className: "pv-check" },
        h("b", null, t("قبل النشر", "Before you publish")),
        h("ul", { style: { padding: 0, margin: 0 } }, checks.map(([ok, txt], i) => h("li", { key: i, className: ok ? "ok" : "warn" }, txt)))
      )
    );
  },
});
CMS.registerPreviewTemplate("blog", PostPreview);

// Let the browser pick right-to-left or left-to-right per field as you type.
new MutationObserver(() => {
  document.querySelectorAll('input[type="text"]:not([dir]), textarea:not([dir]), [contenteditable="true"]:not([dir])')
    .forEach(el => el.setAttribute("dir", "auto"));
}).observe(document.documentElement, { childList: true, subtree: true });

// Project preview: the card and page as the visitor will see them, in both languages.
const CAT_NAMES = { stat: "النمذجة الإحصائية", bi: "لوحات Power BI", ai: "الذكاء الاصطناعي والهاكاثون" };
const ProjectPreview = createClass({
  render() {
    const e = this.props.entry, get = k => e.getIn(["data", k]);
    const js = v => (v && v.toJS ? v.toJS() : v || []);
    const imgs = js(get("imgs")).filter(Boolean), hl = js(get("hl")), tools = js(get("tools")), tags = js(get("tags"));
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    const when = get("when") || "", url = get("url") || "", draft = get("draft") === true;
    const checks = [
      [!!(get("ar_t") && get("en_t")), "الاسم مكتوب باللغتين"],
      [!!(get("ar") && get("en")), "الوصف مكتوب باللغتين"],
      [imgs.length > 0, imgs.length ? `عدد الصور ${imgs.length}` : "لا توجد صور، سيظهر رسم بدلًا منها"],
      [tags.length > 0, tags.length ? `الوسم الظاهر على الصورة: ${tags[0]}` : "أضف وسمًا واحدًا على الأقل"],
      [true, url ? "فيه رابط لوحة Power BI وستظهر داخل الصفحة" : "بدون لوحة Power BI"],
      [!draft, draft ? "مسودة: لن يظهر في الموقع" : "سيظهر في الموقع بعد النشر"],
    ];
    return h("div", { dir: "rtl", lang: "ar", className: "pv-root" + (dark ? " pv-dark" : "") },
      h("div", { className: "pv" },
        imgs.length ? h("img", { className: "pv-cover", src: this.props.getAsset(imgs[0]).toString(), alt: "" }) : null,
        h("div", { className: "pv-in" },
          h("div", { className: "pv-meta" }, CAT_NAMES[get("c")] || "", h("span", null, "·"), when === "Live" ? "لوحة منشورة" : when),
          h("h1", null, get("ar_t") || "اسم المشروع"),
          h("p", { className: "pv-sum", dir: "ltr", style: { textAlign: "left" } }, get("en_t") || ""),
          h("div", { className: "pv-body" },
            h("p", null, get("ar") || ""),
            get("en") ? h("p", { dir: "ltr", style: { textAlign: "left", color: "var(--muted)" } }, get("en")) : null,
            hl.length ? h("ul", null, hl.map((x, i) => h("li", { key: i }, x && x.ar))) : null),
          (tools.length || tags.length) ? h("div", { className: "pv-tags", style: { marginTop: "18px" } }, tools.concat(tags).map((x, i) => h("span", { key: i }, x))) : null
        )
      ),
      h("div", { className: "pv-check" }, h("b", null, "قبل النشر"),
        h("ul", { style: { padding: 0, margin: 0 } }, checks.map(([ok, txt], i) => h("li", { key: i, className: ok ? "ok" : "warn" }, txt))))
    );
  },
});
CMS.registerPreviewTemplate("projects", ProjectPreview);
