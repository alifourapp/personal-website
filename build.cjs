// Collects blog posts from content/blog/{ar,en}/*.md into content/posts.json.
// Netlify runs this on every deploy (see netlify.toml). No dependencies needed.
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "content", "blog");
const posts = {}, drafts = {};

function parse(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { body: text };
  const data = {}, lines = m[1].split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const kv = lines[i].match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    let [, k, v] = kv;
    if (v === "" && i + 1 < lines.length && /^\s*-\s/.test(lines[i + 1])) { // list
      const arr = [];
      while (i + 1 < lines.length && /^\s*-\s/.test(lines[i + 1])) arr.push(lines[++i].replace(/^\s*-\s*/, "").replace(/^(['"])(.*)\1$/, "$2"));
      data[k] = arr; continue;
    }
    if (/^[>|][-+]?$/.test(v)) { // block scalar
      const fold = v[0] === ">", buf = [];
      while (i + 1 < lines.length && (/^\s+/.test(lines[i + 1]) || lines[i + 1] === "")) buf.push(lines[++i].replace(/^\s{2}/, ""));
      v = fold ? buf.join(" ").replace(/\s+/g, " ").trim() : buf.join("\n").trim();
    } else {
      // long values are wrapped onto indented lines by the editor: join them back
      while (i + 1 < lines.length && /^\s+\S/.test(lines[i + 1]) && !/^\s*-\s/.test(lines[i + 1])) v += " " + lines[++i].trim();
      if (/^(['"])[\s\S]*\1$/.test(v)) {
        try { v = v[0] === '"' ? JSON.parse(v) : v.slice(1, -1).replace(/''/g, "'"); } catch (e) { v = v.slice(1, -1); }
      }
    }
    data[k] = v;
  }
  data.body = m[2].trim();
  return data;
}

for (const lang of ["ar", "en"]) {
  const dir = path.join(root, lang);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".md"))) {
    const slug = f.replace(/\.md$/, "");
    const d = parse(fs.readFileSync(path.join(dir, f), "utf8"));
    if (String(d.draft) === "true") { // drafts stay out of the site, but the dashboard lists them
      drafts[slug] = drafts[slug] || { slug, date: d.date || "" };
      drafts[slug][lang] = { title: d.title || slug };
      continue;
    }
    posts[slug] = posts[slug] || { slug, date: d.date || "", cover: "" };
    if (d.cover && !posts[slug].cover) posts[slug].cover = d.cover;
    if (d.date && !posts[slug].date) posts[slug].date = d.date;
    posts[slug][lang] = { title: d.title || slug, summary: d.summary || "", tags: Array.isArray(d.tags) ? d.tags : [], body: d.body || "" };
  }
}
const list = Object.values(posts).sort((a, b) => String(b.date).localeCompare(String(a.date)));
fs.writeFileSync(path.join(__dirname, "content", "posts.json"), JSON.stringify(list, null, 1));
// Projects: content/projects/*.json (edited from /admin) -> content/projects.json for the site
const projDir = path.join(__dirname, "content", "projects"), projects = [], projectDrafts = [];
if (fs.existsSync(projDir)) {
  for (const f of fs.readdirSync(projDir).filter(f => f.endsWith(".json"))) {
    let p; try { p = JSON.parse(fs.readFileSync(path.join(projDir, f), "utf8")); } catch (e) { console.warn("skipped (not valid JSON): " + f); continue; }
    p.id = String(p.id || f.replace(/\.json$/, "")).toLowerCase().replace(/[^a-z0-9-]/g, "-");
    if (p.draft === true || p.draft === "true") { projectDrafts.push({ id: p.id, title: p.ar_t || p.en_t || p.id }); continue; }
    const list = v => Array.isArray(v) ? v.filter(x => x !== null && x !== "") : (v ? String(v).split(",").map(x => x.trim()).filter(Boolean) : []);
    projects.push({
      id: p.id, order: Number(p.order) || 999, c: p.c || "stat", when: p.when || "",
      ar_t: p.ar_t || p.en_t || p.id, en_t: p.en_t || p.ar_t || p.id, ar: p.ar || p.en || "", en: p.en || p.ar || "",
      hl: list(p.hl).map(h => [h.ar || h.en || "", h.en || h.ar || ""]).filter(h => h[0] || h[1]),
      tools: list(p.tools), tags: list(p.tags), imgs: list(p.imgs), url: p.url || ""
    });
  }
}
projects.sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
projects.forEach(p => { delete p.order; if (!p.hl.length) delete p.hl; if (!p.url) delete p.url; });
fs.writeFileSync(path.join(__dirname, "content", "projects.json"), JSON.stringify(projects, null, 1));

// Texts edited on the site with the pencil icons: content/site-text.json -> injected into index.html
const stFile = path.join(__dirname, "content", "site-text.json"), idx = path.join(__dirname, "index.html");
if (fs.existsSync(stFile)) {
  try {
    const st = JSON.parse(fs.readFileSync(stFile, "utf8"));
    const json = JSON.stringify(st).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
    const html = fs.readFileSync(idx, "utf8");
    const marker = "window.SITE_TEXT = {}; /*SITE_TEXT_INJECT*/";
    if (html.includes(marker)) { fs.writeFileSync(idx, html.replace(marker, () => "window.SITE_TEXT = " + json + ";")); console.log("site-text.json: injected"); }
  } catch (e) { console.warn("site-text.json skipped (not valid JSON): " + e.message); }
}

// Small file for the dashboard at /admin/dashboard.html
fs.writeFileSync(path.join(__dirname, "content", "build-info.json"), JSON.stringify({
  built_at: new Date().toISOString(),
  posts: list.length,
  projects: projects.length,
  project_drafts: projectDrafts,
  drafts: Object.values(drafts).sort((a, b) => String(b.date).localeCompare(String(a.date)))
}, null, 1));
console.log(`posts.json: ${list.length} post(s), ${Object.keys(drafts).length} draft(s); projects.json: ${projects.length} project(s), ${projectDrafts.length} draft(s)`);
