const assert=require("node:assert/strict");
const {spawn}=require("node:child_process");
const {chromium}=require('playwright-core');
const chrome=require('@sparticuz/chromium');
const host='http://127.0.0.1:3179';
const server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','-H','127.0.0.1','-p','3179'],{stdio:'inherit'});
async function test(){
const b=await chromium.launch({args:chrome.args,executablePath:await chrome.executablePath(),headless:true});
try{
const p=await b.newPage({locale:'ko-KR',timezoneId:'Asia/Seoul'});
const errors=[];
p.on('pageerror',err=>errors.push(err.message));
await p.route('**/*',route=>route.request().url().startsWith(host)||route.request().url().startsWith('data:')?route.continue():route.abort());
const fs=require('fs'),path=require('path');
const fontFile=require.resolve('@fontsource/noto-sans-kr/400.css');
const css=fs.readFileSync(fontFile,'utf8').replace(/url\((?:['"]?)(\.\/files\/[^'")]+)(?:['"]?)\)/g,(_,src)=>'url(data:font/woff2;base64,'+fs.readFileSync(path.resolve(path.dirname(fontFile),src)).toString('base64')+')');
const cases=[["pension-age","1968년생은 ",["/pension-compare","/retirement-runway"]],["pension-compare","정상 개시가 만",["/pension-age","/retirement-goal"]],["retirement-runway","생활비가 월 2",["/retirement-goal","/insights/savings-pause"]],["retirement-goal","65세부터 90",["/goal-savings","/insights/100-million"]],["deposit-monthly","연 3%에 1억",["/savings-interest","/insights/bonus-interest"]],["family-birthday","전통적인 세는나",["/lunar","/days"]]];
const map=await (await p.request.get(host+'/sitemap.xml')).text();
const linkSet=new Set();
await p.goto(host+'/guides');
assert.equal(await p.locator('main article').count(),12);
for (const [slug] of cases) assert(await p.locator('main a[href="/guides/'+slug+'"]').count());
for (const [slug,lead,more] of cases) {
 const path='/guides/'+slug;
 assert(map.includes('https://myeotiji.kr'+path+'</loc>'),slug+' sitemap');
 await p.goto(host+'/'+slug,{waitUntil:'networkidle'});
 assert(await p.locator('main a[href="'+path+'"]').count(),slug+' return');
 const r=await p.goto(host+path,{waitUntil:'networkidle'});assert.equal(r.status(),200);
 await p.addStyleTag({content:css+'\nmain,main *{font-family:"Noto Sans KR",sans-serif!important}'});
 await p.evaluate(()=>document.fonts.ready);
 assert(await p.locator('main a[href="/'+slug+'"]').count()>=2);
 assert((await p.locator('main').innerText()).includes(lead));
 assert.equal(await p.locator('link[rel=canonical]').getAttribute('href'),'https://myeotiji.kr'+path);
 assert((await p.locator('meta[name=description]').getAttribute('content')).length>70);
 const schema=await p.locator('main script[type="application/ld+json"]').allTextContents();
 for(const t of ['Article','FAQPage'])assert(schema.some(s=>JSON.parse(s)['@type']===t));
 for (const url of await p.locator('main a').evaluateAll(as=>as.map(a=>a.getAttribute('href')))) if(url.startsWith('/'))linkSet.add(url);
 for(const u of more)assert(await p.locator('main a[href="'+u+'"]').count());
 for (const colorScheme of ['dark','light']){
  await p.emulateMedia({colorScheme});
  for (const width of [320,360,390,1280]) {
    await p.setViewportSize({width,height:844});
    const bad=await p.evaluate(()=>[...document.querySelectorAll('main, main table, main th, main td, main h1,main p, main figure')].filter(e=>e.getBoundingClientRect().right>innerWidth+1||e.getBoundingClientRect().left<0||e.scrollWidth>e.clientWidth+2).map(e=>e.tagName+e.innerText.slice(0,16)));
    if(bad.length) errors.push([slug,width,bad]);
  }
 }
 console.log('PASS content '+slug+' '+JSON.stringify(errors.slice(-1)));
}
for(const u of linkSet){const r=await p.request.get(host+u);if(!r.ok())errors.push([u,r.status()]);}
assert.equal(errors.length,0,JSON.stringify(errors.slice(0,3)));
console.log('PASS 48 guide layouts, 12 listings, metadata, schema, sitemap, '+linkSet.size+' internal links');
}finally{await b.close()}
}
test().catch(e=>{console.error('QA FAIL',e);process.exitCode=1}).finally(()=>server.kill());
