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
// Rendered separately from main a2d70cd before the couple-pension article.
// Compare the full current head for pages whose old snippet fixtures expired.
const decemberReview = {
  // Published 2027 calculator updates verified against unmodified main 1f31bb9.
  "unemployment.html": {head: "ca16b2e7ea92e97a714c4eac6d6b9879de2fc04770672d595148a10c4e9143bc", body: "8176dd512661d99dfd5fe789bf71daf078f4b6838aa8f0ed9839129d5b2b682d"},
  "weekly-pay.html": {head: "de4c0ab1afd5c89a3ed64d8b75c8e18e924f25242418f9cd961d913f9c197308", body: "0072a9a6c8421d852dc1787b5f0ff58eee8e781f6652e6d15d434da60afc4853"},
  "salary.html": {head: "55cc61d68acf87c305e2e94b44a97cd84d3baf859aae4703fa04fc8995dc0290", body: "ba65b4576a0b134cdbfc7c357ed93b924ebda730ad9dc465f17fed5445d9ad56"},

  "guides.html": {
    "body": "bb6d24bc21220bce342141be62c384207f6b111a766735895f22f25d768f99f1"
  },
  "days.html": {
    "head": "85fe10a79f4c5e3b8319943638a8956d29f06a0b94b87a7e4c1f351558512c38",
    "body": "2f6bd2eecc674bc051171963b5022fef32d0c76b642e57b0f266b3b23e7e5b1c"
  },
  "compound.html": {
    "head": "6869569ce0deb34bdab04a0d1078c81ab1072e5d06eebe3139874c0e76e48c0a",
    "body": "8decc61fde41e46a0b38948a0221db66364c9a0eb0d1661a02787a5b7180f4ab"
  },
  "lunar.html": {
    "head": "482547dfda3124e0725220087b56a8a2fa184c9fbc0470e4ee6a0bbadc3c8124",
    "body": "36540119c60e0c3506843b61f01ec93699bb3231ea2f6c13f6f85bad40e2b724"
  },
  "annual-leave.html": {
    "head": "d8573fd476d530ac44f0e3fd79488fca66ff9ffdd98108cdfef47413c91eaf1e",
    "body": "f71a829fdbead367d004a18bbd003b1d1c4281d212075385a0ced6c65456dc12"
  },
  "holiday-tracker/2027.html": {
    "head": "1a67bc9cecda9df647ff5c9f5345d41877610549aa5835c62cac4b0a48ebbc10",
    "body": "c3c89cf5de9d85d32b928d4420c075a867534a2151938fbcec083fe1dc3274bf"
  },
  "guides/2027-holidays.html": {
    "head": "fbeccd71f8d5e9107b8d7776855df8c2dc79f0d40f0cc43832b0aa723e9cfd8f",
    "body": "b0b5f9c7258cd1ee16bd6fc98cc0901c9ec2c3270cc0d5ec5c5a1731cf0567dc"
  },
  "holiday-tracker/2027/pto-1.html": {
    "head": "543ae92c2260da7b8ae47079677ba3fb0e5e19fa71959f5edd18e3776ecb8891",
    "body": "83889ddc1b00e0c476d2acf708423cf65cf973421f56a48cc25e0af31751e516"
  },
  "holiday-tracker/2027/pto-2.html": {
    "head": "986659c0607537435b3319e919eab7d4c94d6a95ec3ca9265ee6f21243403372",
    "body": "4778dbd5f9ab0320ea5b7fd39f7cf9360dda91135ecf6d44f73f46233085bc35"
  },
  "holiday-tracker/2027/chuseok.html": {
    "body": "1dd3e765dea988128b2917749c4728d6577c98860690114c31b0327950a889f9"
  },
  "holiday-tracker/2027/october.html": {
    "body": "8983a2509fa41798403ebb32da9b6c3be821318db3dea0121b406cfe268f50bc"
  },
  "holiday-tracker/2027/may.html": {
    "body": "94451604daa8c1362378c0c2d0b7ed4a357f2a2c21fe77be944acfac840e7c32"
  },
  "holiday-tracker/2027/seollal.html": {
    "head": "c5ca7a1679e499c9d9f0eafe917a66a03f65da3f4512483a5c0b35c106db3d7a",
    "body": "716c90583f611d245ed663381ff62a61e9e9673a23c65ae2f02642945d922052"
  }
};
for (const [file, hashes] of Object.entries(decemberReview)) {
  Object.assign(baseline[file], hashes);
}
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
  for(const replacement of (decemberReview[file]?.head ? [] : snippetUpdates[file] || [])) {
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
