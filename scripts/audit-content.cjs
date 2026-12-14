/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs");
const { JSDOM } = require("jsdom");
const base = process.argv[2] || ".next/server/app";
const read = (f) => fs.readFileSync(f, "utf8");
const paths = [
  ...read(base + "/sitemap.xml.body").matchAll(/<loc>(.*?)<\/loc>/g),
].map((m) => new URL(m[1]).pathname);
const clean = (s) => s.replace(/\s+/gu, " ").trim();
const pages = paths.map((path) => {
  const dom = new JSDOM(
    read(base + (path === "/" ? "/index" : path) + ".html"),
  );
  const doc = dom.window.document;
  const select = (s) => [...doc.querySelectorAll(s)];
  const title = doc.title,
    lang = doc.documentElement.lang;
  const canonical = doc.querySelector("link[rel=canonical]")?.href;
  const issues = [];
  if (!title || select("h1").length !== 1) issues.push("title/h1");
  if (!canonical || new URL(canonical).pathname !== path)
    issues.push("canonical");
  if (doc.querySelector("meta[name=robots]")?.content.includes("noindex"))
    issues.push("noindex");
  const broken = select('a[href^="/"]')
    .map((e) => e.getAttribute("href").split(/[?#]/)[0])
    .filter((p) => !paths.includes(p));
  if (broken.length) issues.push(...new Set(broken));
  select("script,style,nav,header,footer,select,button,svg").forEach((e) =>
    e.remove(),
  );
  const text = clean(doc.body.textContent);
  const blocks = new Set(
    select("p,li,td,h2,h3,dd")
      .map((e) => clean(e.textContent))
      .filter((s) => s.length >= 12),
  );
  dom.window.close();
  return { path, title, lang, issues, blocks, text };
});
function grams(s) {
  return new Set(
    Array.from({ length: Math.max(0, s.length - 6) }, (_, i) =>
      s.slice(i, i + 7),
    ),
  );
}
for (const p of pages) p.grams = grams(p.text);
console.log(
  "URL\t언어\t본문자수\t고유문단수\t가장유사한URL\t7자문자열자카드%\t검사경고",
);
for (const p of pages) {
  let best = 0,
    near = "";
  const unique = new Set(p.blocks);
  for (const q of pages) {
    if (p === q) continue;
    if (p.title === q.title) p.issues.push("title=" + q.path);
    if (p.lang !== q.lang) continue;
    for (const b of q.blocks) unique.delete(b);
    let n = 0;
    for (const g of p.grams) if (q.grams.has(g)) n++;
    const score = n / (p.grams.size + q.grams.size - n);
    if (score > best) {
      best = score;
      near = q.path;
    }
  }
  console.log(
    [
      p.path,
      p.lang,
      p.text.length,
      unique.size,
      near,
      (100 * best).toFixed(1),
      p.issues.join(","),
    ].join("\t"),
  );
}
