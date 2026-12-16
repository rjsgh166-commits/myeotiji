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
const out=p.locator('main section[aria-live=polite]');
const cases=[["deposit-monthly","211,500원"],["family-birthday","2029년 5월 10일"],["pension-age","만 65세"],["retirement-runway","81세 8개월"],["retirement-goal","300,000,000원"],["pension-compare","700,000원"]];
const styleSignature=()=>p.evaluate(()=>{
const main=document.querySelector('main'),card=main.querySelector('section'),hero=main.querySelector('#planning-result > div:first-child')||main.querySelector('.bg-blue-600.text-white');
return [getComputedStyle(main).backgroundColor,getComputedStyle(main.firstElementChild).maxWidth,getComputedStyle(main.querySelector('h1')).fontSize,getComputedStyle(card).borderRadius,getComputedStyle(card).backgroundColor,getComputedStyle(hero).backgroundColor];
});
const ref={};
await p.goto(host+'/savings-interest',{waitUntil:'networkidle'});
for(const width of [1280,390,360,320]){
 await p.setViewportSize({width,height:844});ref[width]=await styleSignature();
}
console.log('REFERENCE '+JSON.stringify(ref[1280]));
for(const [slug,expected] of cases){
  const r=await p.goto(host+'/'+slug,{waitUntil:'networkidle'});
  assert.equal(r.status(),200);
  await p.addStyleTag({content:css+'\nmain,main *{font-family:"Noto Sans KR",sans-serif!important}'});
  assert(await p.evaluate(async()=> (await document.fonts.load('18px "Noto Sans KR"','계산기')).length>0));
  await p.evaluate(()=>document.fonts.ready);
  await p.getByText('계산 결과 바로 보기 ↓').click();
  await p.waitForFunction(()=>location.hash==='#planning-result' && document.getElementById('planning-result').getBoundingClientRect().top<innerHeight);
  assert(await p.evaluate(()=>document.getElementById('planning-result').getBoundingClientRect().top<innerHeight));
  await p.evaluate(()=>window.scrollTo(0,0));
  assert.equal(await p.locator('link[rel=canonical]').getAttribute('href'),'https://myeotiji.kr/'+slug);
  assert((await out.innerText()).includes(expected),slug+' default');
  async function check(){
    const issues=await p.evaluate(()=>{
      const issues=[];
      if(document.documentElement.scrollWidth>innerWidth)issues.push('page overflow');
      const main=document.querySelector('main');
      for(const e of main.querySelectorAll('input,button,strong,p,h1,summary,label,small')){
        const r=e.getBoundingClientRect(),style=getComputedStyle(e);
        if(!r.width)continue;
        if(r.right>innerWidth+1||r.left<0||e.scrollWidth>e.clientWidth+2&&e.clientWidth)issues.push(e.tagName+' overflow '+e.textContent.slice(0,15));
        if(e.matches('input,button')&&r.height<44)issues.push(e.tagName+' height '+r.height);
        if(e.matches('input,strong')&&parseFloat(style.fontSize)<18)issues.push('small font');
        if(e.matches('input')&&(style.backgroundColor!=='rgb(255, 255, 255)'||style.color!=='rgb(16, 37, 66)'))issues.push('contrast '+style.color+' '+style.backgroundColor);
      }
      return issues;
    });
    if(issues.length)errors.push([slug,p.viewportSize().width,...issues]);
  }
  for(const colorScheme of ['dark','light']){
    await p.emulateMedia({colorScheme});
    for(const width of [1280,390,360,320]){
      await p.setViewportSize({width,height:844});await check();
      await p.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      const buttons=await p.locator('main [data-guide-button]').evaluateAll(nodes=>nodes.map(e=>{
        const rect=e.getBoundingClientRect();
        return {url:e.getAttribute('href'),top:rect.top,bottom:rect.bottom,height:rect.height,left:rect.left,right:rect.right,fg:getComputedStyle(e).color};
      }));
      assert.equal(buttons.length,2);
      assert(buttons[0].bottom<844 && buttons[0].top>=0,slug+' fold '+JSON.stringify(buttons));
      for(const el of buttons)assert(el.height>=48 && el.left>=0 && el.right<=width+1 && el.url==='/guides/'+slug,slug+JSON.stringify(el));
      assert.deepEqual(await styleSignature(),ref[width]);
      assert(await p.evaluate(()=>{
        const r=document.querySelector('#planning-result'),left=document.querySelector('main section');
        return getComputedStyle(document.body).backgroundColor===getComputedStyle(document.querySelector('main')).backgroundColor &&
        getComputedStyle(r.querySelector('strong')).color==='rgb(255, 255, 255)' &&
        (innerWidth>=1024 ? r.getBoundingClientRect().left>left.getBoundingClientRect().right : r.getBoundingClientRect().top>=left.getBoundingClientRect().bottom-1)
      }),slug+' theme/grid '+width+' '+colorScheme);
      await p.locator('main input').first().fill('');assert((await out.innerText()).includes('확인'));
      await p.getByText('예시로 초기화',{exact:true}).click();assert((await out.innerText()).includes(expected));
    }
  }
  const input=async(key,val,expected)=>{
    await p.fill('#'+key,val);
    const result=await out.innerText();
    assert(result.includes(expected),slug+' '+key+' '+val+' '+result.slice(0,95));
    await check();
  };
  if(slug==='deposit-monthly'){
    await input('principal','20','세후 월평균');await input('interest','6.5','917원');
    await input('principal','100000000','확인');
    await p.getByText('예시로 초기화',{exact:true}).click();
    await p.getByRole('button',{name:'3억원',exact:true}).click();
    assert((await out.innerText()).includes('634,500원'));
    await input('interest','0','목표 달성 불가');await input('interest','4','846,000원');await input('tax','0','1,000,000원');
  }else if(slug==='family-birthday'){
    await input('month','2','2월 10일');await input('day','29','없는 날짜');await input('birth','1968','2028년 2월 29일');
    await input('birth','196812','2028년');assert.equal(await p.inputValue('#birth'),'1968');
    const click=name=>p.getByRole('button',{name,exact:true}).click();
    await click('예시로 초기화');
    await click('음력 평달');
    await p.fill('#birth','1967');await p.fill('#month','8');await p.fill('#day','15');
    assert((await out.innerText()).includes('2027년 9월 15일'));
    for(const colorScheme of ['light','dark']){
      await p.emulateMedia({colorScheme});
      for(const width of [320,360,390,1280]){
        await p.setViewportSize({width,height:844});await check();
      }
    }
    await p.fill('#birth','2025');await p.fill('#month','6');await p.fill('#day','1');
    await click('음력 윤달');
    assert((await p.locator('main').innerText()).includes('2025년 7월 25일'));
    await p.fill('#birth','2026');
    assert((await out.innerText()).includes('윤6월이 없습니다'));
    await p.fill('#birth','2025');await p.getByRole('button',{name:/평달로 챙기기/}).click();
    assert((await out.innerText()).includes('평달 적용'));
    assert((await out.innerText()).includes('변환 범위 밖'));
    await check();
    const download=p.waitForEvent('download',{timeout:6000});
    await click('이미지');
    const image=await download;
    assert(fs.statSync(await image.path()).size>1000);
    await click('예시로 초기화');
    assert(await p.getByRole('button',{name:'양력',exact:true}).getAttribute('aria-pressed')==='true');
    assert((await out.innerText()).includes('2029년 5월 10일'));
    console.log('PASS birthday lunar, leap exceptions, reset, PNG download, 8 extra layouts');
  }else if(slug==='pension-age'){
    await input('birth','1968','만 64세');await input('birth','1952','만 60세');await input('month','13','확인');
  }else if(slug==='pension-compare'){
    await input('years','1','940,000원');await p.locator('main summary').first().click();await check();
    await input('years','6','확인');await input('years','12','확인');
  }else if(slug==='retirement-runway'){
    await input('cost','100','충당 가능');await input('end','65','높게');
  }else{
    await input('start','68','336,000,000원');await input('income','400','72,000,000원');
  }
  for (const position of ['top','bottom']){
    await p.locator('[data-guide-button="'+position+'"]').click({timeout:7000});
    await p.waitForURL(host+'/guides/'+slug,{timeout:9000});
    await p.locator('main a[href="/'+slug+'"]').first().click({timeout:7000});
    await p.waitForURL(host+'/'+slug,{timeout:9000});
  }
  console.log('PASS both guide buttons, round trips',slug);
  console.log('QA PASS inputs '+slug+' issues '+JSON.stringify(errors.slice(-1)));
}
await p.goto(host+'/',{waitUntil:'networkidle'});
for(const [slug] of cases)assert(await p.locator('a[href="/'+slug+'"]').count()>0,slug+' home');
const sitemap=await (await p.request.get(host+'/sitemap.xml')).text();
for(const [slug] of cases)assert(sitemap.includes('https://myeotiji.kr/'+slug+'</loc>'),slug+' sitemap');
console.log('QA homepage + sitemap OK');
assert.equal(errors.length,0,JSON.stringify(errors.slice(0,3)));
console.log('QA ALL PASS 48 layouts');
}finally{await b.close()}
}
test().catch(e=>{console.error('QA FAIL',e);process.exitCode=1}).finally(()=>server.kill());
