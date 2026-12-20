/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS regression runner uses the repository React instance. */
// Run after npm run build. Korean fingerprints were captured from v35 main.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
const output = path.resolve(__dirname, '../.next/server/app');
const baseline = require('./fixtures/korean-v35-seo.json');
Object.assign(baseline, Object.fromEntries(Object.entries(require('./fixtures/content-review-2026-12.json')).map(([file, body]) => [file, { ...baseline[file], body }])));
// Rendered on main 8546422 after adding the six pension, savings and family guides.
const planningReview = {
  "guides.html": {
    "head": "77a19c5419f6f1de9a30fe4c211f322d7f45e40491e15f14ff146f2053a44058",
    "body": "3e1a437143704229ff32a60fd0228e6687c643101cdb6fb63bdd1ec8636783ab"
  },
  "index.html": {
    "body": "543b21a8e794a91ad8cae24d9e9b8ee56fd4ef5fae0d7340c7855b058919c73b"
  },
  "guides/stacked-discount.html": {
    "head": "e0d2ac8b642d1fe04216245369c129beb74dbda845adf8069aa06b2af6fb72eb"
  },
  "guides/2027-holidays.html": {
    "head": "08f9af6b01818f9df6a7f336a706e6a655eee9eec24069fd4c20ac8b3e0afde6"
  },
  "guides/age.html": {
    "head": "960b3c59f225d36bd23f2369b364476f8f0ddb22210608555348d79fe68882e0"
  },
  "guides/lunar-birthday.html": {
    "head": "1e3fe638ebddd56764d779f27260a69a00ef08d4e4224434f797c33a48e7a179"
  },
  "guides/stock-average.html": {
    "head": "780b5d13dcad73d2b624da93a5d05b1343bb8110b576b28cbc5a09a3ce57fb62"
  },
  "guides/fee-calculation.html": {
    "head": "28879587f76e1ec43fbbd5d601e806b7317f9b95079dd4c5123998c93a3f9bcf"
  }
};
for (const [file, hashes] of Object.entries(planningReview)) Object.assign(baseline[file], hashes);
const snippetUpdates = require('./fixtures/search-snippet-updates.json');
const hash = value => crypto.createHash('sha256').update(value).digest('hex');
function metaTags(source) {
  const head = source.includes('<head>') ? source.match(/<head>([\s\S]*?)<\/head>/)[1] : source;
  // Asset content-version queries can change across builds; paths must stay identical.
  return (head.replace(/\?(?:opengraph-image|twitter-image)\.[^"<]+/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>|<link[^>]*rel="(?:preload|stylesheet)"[^>]*>/g, '')
    .match(/<meta[^>]*>|<link[^>]*>|<title>[\s\S]*?<\/title>/g) || []).sort().join('\n');
}
const decoder = new JSDOM('').window.document.createElement('textarea');
function bodyText(source) {
  if (source.includes('data-home-search')) {
    const dom = new JSDOM(source), doc = dom.window.document;
    const search = doc.querySelector('[data-home-search]');
    doc.querySelector('[data-home-thresholds]').after(search);
    source = dom.serialize(); dom.window.close();
  }
  source = source.replace(/<nav\b[^>]*data-mobile-ui="calculator-nav"[^>]*>[\s\S]*?<\/nav>/g, '');
  // New contextual navigation and share controls are checked separately.
  source = source.replace(/<section data-(?:related-insights|result-share|article-share|widget-link|home-reading|check-log|leave-tools|fee-tools|operator|review-process)=""[\s\S]*?<\/section>/g, '');
  source = source.replace(/<a data-directory=""[^>]*>전체 서비스 보기<\/a>/g, '');
  const body = source.match(/<body[^>]*>([\s\S]*?)<\/body>/)[1]
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '').replace(/<[^>]*>/g, ' ');
  decoder.innerHTML = body;
  return decoder.value.replace(/\s+/g, ' ').trim();
}
const calculators = new Set([...fs.readFileSync(path.join(__dirname, "../app/_lib/calculators.ts"), "utf8").matchAll(/href: "\/([^"]+)"/g)].map(match => match[1] + ".html"));
assert.equal(calculators.size, 24);
const planningCalculators = [...fs.readFileSync(path.join(__dirname, "../app/_lib/calculators.ts"), "utf8").matchAll(/"href":"\/([^"]+)"/g)].map(match => match[1] + ".html");
assert.equal(planningCalculators.length, 6);
for (const [file, expected] of Object.entries(baseline)) {
  const source = fs.readFileSync(path.join(output, file), 'utf8');
  assert.equal((source.match(/<section data-worked-example/g) || []).length, calculators.has(file) ? 1 : 0, file + ": worked comparison count");
  let normalizedHead = metaTags(source);
  if (file === "index.html") {
    const home = new JSDOM(source).window.document;
    assert(home.querySelector('link[type="application/rss+xml"][href="https://myeotiji.kr/rss.xml"]'));
    assert(home.querySelector('footer a[href="/sitemap"]'));
    assert.equal(home.querySelectorAll('[data-home-reading] a[href^="/insights/"]').length, 3);
  }
  if (file === "index.html" || file === "insights/2027.html") normalizedHead = normalizedHead.split("\n").filter(tag => !tag.includes('type="application/rss+xml"')).join("\n");
  for(const replacement of snippetUpdates[file] || []) {
    assert(normalizedHead.includes(replacement.current), `${file}: intended search snippet missing`);
    normalizedHead = normalizedHead.replace(replacement.current, replacement.baseline);
  }
  assert.equal(hash(normalizedHead), expected.head, `${file}: Korean metadata changed`);
  for (const [name, marker] of Object.entries({"annual-leave.html":"leave-tools","fee.html":"fee-tools","about.html":"operator","guides/editorial-policy.html":"review-process"})) {
    if (file===name) assert.ok(source.includes("data-"+marker+"="),file+" missing "+marker);
  }
  if(source.includes("data-worked-example=")) assert.ok(source.includes("data-check-log="),file+" missing verification");
  assert.equal(hash(bodyText(source)), expected.body, `${file}: Korean content changed`);
  assert(source.includes('<html lang="ko"'), `${file}: Korean document language changed`);
}
const sitemap = fs.readFileSync(path.join(output, 'sitemap.xml.body'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const insights = urls.filter(url => new URL(url).pathname.startsWith('/insights/'));
assert(insights.length >= 4);
assert.equal(urls.length, 318 + insights.length);
assert.equal(new Set(urls).size, urls.length);
const hub = fs.readFileSync(path.join(output, 'insights.html'), 'utf8');
const rssTag = '<link rel="alternate" type="application/rss+xml" href="https://myeotiji.kr/rss.xml"/>';
assert(hub.includes(rssTag));
const feed = fs.readFileSync(path.join(output, 'rss.xml.body'), 'utf8');
assert(Buffer.byteLength(feed) < 10000000);
const xml = new JSDOM(feed, { contentType: "text/xml" });
const items = [...xml.window.document.querySelectorAll("rss > channel > item")];
assert.equal(items.length, Math.min(30, insights.length));
const feedLinks = items.map(item => item.querySelector("link").textContent);
assert.equal(new Set(feedLinks).size, items.length);
for (const item of items) {
  const link = item.querySelector("link").textContent;
  assert(insights.includes(link) && item.querySelector("guid").textContent === link);
  assert(Number.isFinite(Date.parse(item.querySelector("pubDate").textContent)));
  const body = JSDOM.fragment(item.querySelector("description").textContent);
  assert(body.querySelector('table') && body.querySelectorAll('p').length >= 8);
  for (const a of body.querySelectorAll("a")) assert(urls.includes(a.href), a.href);
}
xml.window.close();
const descriptions = new Set();
for (const url of insights) {
  const route = new URL(url).pathname;
  assert(hub.includes('href="' + route + '"'), route);
  const article = fs.readFileSync(path.join(output, route.slice(1)+'.html'), 'utf8');
  assert(article.includes('data-article-share=""') && article.includes('출처 복사'), route);
  assert(article.includes(rssTag), route);
  const dom = new JSDOM(article);
  const doc = dom.window.document;
  const description = doc.querySelector('meta[name="description"]').content.trim();
  assert([...description].length > 70 && !descriptions.has(description), route + ': short or duplicate description');
  descriptions.add(description);
  assert.equal(doc.querySelector('meta[property="og:description"]').content, description, route);
  assert.equal(doc.querySelector('meta[name="twitter:description"]').content, description, route);
  assert.equal(doc.querySelectorAll('h1').length, 1, route);
  const story = doc.querySelector('article');
  assert.equal(JSON.parse(story.querySelector('script[type="application/ld+json"]').textContent).headline, story.querySelector('h1').textContent, route);
  const comparison = story.querySelector(':scope > table');
  assert(comparison.tBodies[0].rows.length >= 3, route);
  assert(comparison.nextElementSibling.matches('p'), route);
  assert(story.querySelector(':scope > figure figcaption'), route);
  const related = new Set([...story.querySelectorAll('a[href^="/insights/"]')].map(a => 'https://myeotiji.kr' + a.getAttribute('href')));
  assert(related.size >= 2 && related.size <= 3 && !related.has(url), route);
  for (const link of related) assert(insights.includes(link), link);
  const tool = story.querySelector(':scope > details:not([open])');
  const sliders = tool.querySelectorAll('input[type="range"]');
  assert(sliders.length > 0 && sliders.length === tool.querySelectorAll('input[type="text"]').length, route);
  assert(story.querySelector('#basis time') && story.querySelector('a[href="#basis"]'), route);
  dom.window.close();
  assert(article.includes('href="/insights"') && article.includes('rel="canonical" href="'+url+'"'),route);
  assert([...calculators, ...planningCalculators].some(file => article.includes('href="/'+file.slice(0,-5)+'"')),route);
}
let international = 0;
for (const url of urls) {
  const pathname = new URL(url).pathname;
  const locale = pathname.split('/')[1];
  if (!['en', 'ja', 'zh-hans', 'es', 'pt-br', 'id', 'hi', 'fr', 'ar', 'bn', 'ur', 'vi'].includes(locale)) continue;
  international++;
  const source = fs.readFileSync(path.join(output, pathname.slice(1) + '.html'), 'utf8');
  const doc = new JSDOM(source).window.document;
  const tag = locale === 'zh-hans' ? 'zh-Hans' : locale === 'pt-br' ? 'pt-BR' : locale;
  assert.equal(doc.documentElement.dir, ["ar","ur"].includes(locale) ? "rtl" : "ltr");
  assert.equal(doc.documentElement.lang, tag, `${pathname}: language`);
  assert.equal(doc.querySelector('link[rel="canonical"]').href, url, `${pathname}: canonical`);
  assert.equal(doc.querySelector('meta[name="twitter:title"]').content, doc.title);
  assert.equal(doc.querySelector('meta[name="twitter:description"]').content,
    doc.querySelector('meta[name="description"]').content);
  assert(!doc.title.includes('몇이지'), `${pathname}: inherited Korean title`);
  assert(!doc.querySelector('meta[name="robots"]').content.includes('noindex'));
  assert.equal(doc.querySelector('meta[property="og:locale"]').content,
    ({en:'en_US',ja:'ja_JP','zh-hans':'zh_CN',es:'es_ES','pt-br':'pt_BR',id:'id_ID',hi:'hi_IN',fr:'fr_FR',ar:'ar_EG',bn:'bn_BD',ur:'ur_PK',vi:'vi_VN'})[locale]);
  doc.defaultView.close();
}
assert.equal(international, 259);
assert(!sitemap.includes('localhost'));
const notFound = fs.readFileSync(path.join(output, '_not-found.html'), 'utf8');
assert(!notFound.includes("adsbygoogle.js"), "404 must not load AdSense");
assert(/name="robots" content="noindex/.test(notFound));
console.log(JSON.stringify({ status: 'PASS', koreanPagesPreserved: 46,
  internationalPages: international, sitemapUrls: urls.length, global404Noindex: true }));

const salaryPage = fs.readFileSync(path.join(output, 'salary.html'), 'utf8');
assert(salaryPage.includes('data-related-insights=""') && salaryPage.includes('href="/insights/'));

assert(urls.includes("https://myeotiji.kr/widgets"));
assert(!urls.some(url => url.includes("/widget.html")));
assert(fs.readFileSync(path.join(output,"widgets.html"),"utf8").includes('id="embed-code"'));
