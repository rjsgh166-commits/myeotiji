const fs = require("node:fs");
const ts = require("typescript");
const assert = require("node:assert/strict");
const React = require("react");
const {renderToStaticMarkup} = require("react-dom/server");
const {JSDOM} = require("jsdom");
process.env.TZ = "Asia/Seoul";
const RealDate = Date;
global.Date = class extends RealDate {
  constructor(...args){super(...(args.length?args:["2026-12-15T03:00:00Z"]))}
  static now(){return new Date().getTime()}
};

// Render calculator logic with a fixed clock. Ignore unrelated app navigation and telemetry.
const Module = require("node:module");
const original = Module._load;
Module._load = function(id,...args){
  if(id==="next/dynamic") return ()=>()=>null;
  if(id.startsWith("next/") || id.includes("_components/") || id.endsWith("/analytics")) return ()=>null;
  return original.call(this,id,...args);
};
const expected = {
  "/deposit-monthly": "211,500원",
  "/family-birthday": "2029년 5월 10일",
  "/pension-age": "만 65세",
  "/retirement-runway": "81세 8개월",
  "/retirement-goal": "300,000,000원",
  "/pension-compare": "700,000원",
  "/job-change": "7,486,468원",
  "/salary": "예상 월 실수령액3,571,533원",
  "/retirement": "예상 퇴직금8,812,388원",
  "/weekly-pay": "예상 주휴수당41,280원",
  "/unemployment": "1일 예상 구직급여66,048원",
  "/hourly-monthly": "예상 월급2,156,880원",
  "/annual-leave": "현재 연차 부여 기준16일",
  "/loan": "월 예상 상환액1,432,246원",
  "/compound": "예상 최종 자산292,465,033원",
  "/savings-interest": "예상 만기 수령액6,096,233원",
  "/goal-savings": "목표까지6년 5개월",
  "/stock-average": "새 평단45,000원",
  "/fee": "차감 후 실수령액96,700원",
  "/rent-conversion": "월세 416,667원",
  "/median-income": "중위소득 61.6%",
  "/days": "태어난 지14일",
  "/age": "오늘 기준 만나이만 36세",
  "/lunar": "변환된 음력 날짜2026.01.01",
  "/holiday-tracker": "총 휴식일 24일",
  "/due-date": "예상 출산 예정일2026년 10월 8일",
  "/discount": "할인 후 가격80,000원",
  "/unit-converter": "변환 결과100",
  "/calorie-burn": "예상 소모 칼로리257 kcal",
  "/dog-age": "사람 나이 환산약 24세"
};
let inputs = {};
require.extensions[".ts"] = require.extensions[".tsx"] = (mod,file)=>{
  let src=fs.readFileSync(file,"utf8");
  src=src.replace("watchDay, localDay, () => null","watchDay, localDay, localDay");
  src=src.replace(/const \[(\w+),([^\]]+)\] = useState(?:<[^>]*>)?\(/g,(match,key)=>Object.hasOwn(inputs,key)?match+JSON.stringify(inputs[key])+" ?? ":match);
  mod._compile(ts.transpileModule(src,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}}).outputText,file);
};
const {CALCULATORS}=require("../app/_lib/calculators.ts");
for (const {href} of CALCULATORS) {
  const page = ["job-change","holiday-tracker"].includes(href.slice(1))?"Calculator":"page";
  inputs=({"/days":{today:"2026-12-15",birthDate:"2026-12-01"},"/lunar":{year:"2026",month:"02",day:"17"},"/annual-leave":{hireDate:"2023-12-15"},"/due-date":{date:"2026-01-01"},"/dog-age":{birthDate:"2024-12-15"}})[href]||{};

  const Component = require("../app/(korean)"+href+"/"+page+".tsx").default;
  const html=renderToStaticMarkup(React.createElement(Component,{}));
  const dom=JSDOM.fragment(html);
  const output=dom.textContent.replace(/\s+/g," ");
  assert.ok(expected[href] && output.includes(expected[href]),href+" expected "+expected[href]+" in "+output.slice(0,550));
}
const {entitlement,fiscalGrant,balance}=require("../app/_lib/leave.ts");
const {quote,settlement}=require("../app/_lib/fees.ts");
assert.equal(entitlement("2026-01-01","2026-12-31",true).current,11);
assert.equal(entitlement("2025-01-01","2026-01-01",true).current,15);
assert.equal(entitlement("1999-01-01","2026-01-01",true).current,25);
assert.equal(entitlement("2020-01-01","2026-01-01",false).current,null);
assert.equal(entitlement("2026-02-01","2026-01-01",true),null);
assert.equal(fiscalGrant("2024-07-01","2025-01-01",true),7.54);
assert.equal(fiscalGrant("2023-01-01","2026-01-01",true),16);
assert.equal(fiscalGrant("2026-04-01","2026-12-31",true),0);
assert.deepEqual(balance(15,3.5,100000),{days:11.5,pay:1150000});
assert.equal(balance(1,2,0),null);
assert.equal(quote("grossUp","100000","3","880").gross,104000);
assert.equal(quote("add","100000","3","880").total,103880);
assert.equal(quote("deduct","100","0","300").net,-200);
assert.equal(quote("deduct","100","100","0"),null);
assert.equal(settlement(100,"1.5","0","0","0"),null);
assert.deepEqual(settlement(10000,"10","7000","3","200"),{fees:5000,net:95000,profit:25000,margin:"25.00%"});
console.log(CALCULATORS.length+" calculator render checks and 16 boundary checks passed");

{
const {deposit,pensionAge,pensionComparison,retirement}=require('../app/(korean)/_planning/model.ts')
assert.equal(deposit(100000000,3,15.4).net,211500)
assert.equal(deposit(200000,6.5,15.4).net,917)
assert.equal(deposit(200000,6.5,15.4).annual,10998)
assert.equal(deposit(100000000,3,15.4,1000000).required,BigInt(472813239))
assert.equal(deposit(100000000,0,15.4,1).required,null)
assert.equal(deposit(10000,0.001,99.99,100000000).required,BigInt("1200000000000000000"))
assert.equal(deposit(500000000,0,15.4).net,0)
assert.deepEqual([1952,1953,1956,1957,1960,1961,1964,1965,1968,1969].map(pensionAge),[60,61,61,62,62,63,63,64,64,65])
for(let y=1;y<=5;y++){
 const {early,late,normalCatch,lateCatch}=pensionComparison(1000000,y)
 assert.equal(early,1e6-y*60000);assert.equal(late,1e6+y*72000)
 for(let m=0;m<250;m++){
 assert.equal(m*1e6>=(m+12*y)*early,m>=normalCatch)
 assert.equal((m-12*y)*late>=m*1e6,m>=lateCatch)
 }}
const v={asset:20000,age:65,end:90,income:100,start:65,rate:0,cost:200,other:0,inflation:0}
assert.equal(retirement(v).exhausted,200)
assert.equal(retirement({...v,start:68}).needed,33600)
assert.equal(retirement({...v,start:68,income:400}).needed,7200)
for (const rate of [-5,0,3,8])for(const inflation of [0,2,5])for(const start of [65,70,85]){
 const k={...v,rate,inflation,start}
 const a=retirement(k).needed
 assert.equal(retirement({...k,asset:a}).exhausted,-1)
 assert(retirement({...k,asset:a-1}).exhausted>=0)
}
console.log('all model checks passed')

}

{
  const {convert,anniversary,countdown}=require("../app/(korean)/family-birthday/calendar.ts");
  const check=(y,m,d,kind,expected)=>assert.equal(convert(y,m,d,kind).time,Date.parse(expected));
  check(2026,1,1,"regular","2026-02-17");
  check(2027,8,15,"regular","2027-09-15");
  check(2025,6,1,"leap","2025-07-25");
  check(2025,6,1,"regular","2025-06-25");
  check(2050,11,18,"regular","2050-12-31");
  assert.ok(convert(2050,11,19,"regular").error);
  assert.ok(convert(2026,6,1,"leap").error);
  assert.ok(convert(2026,2,29,"solar").error);
  assert.ok(convert(2026,1,31,"regular").error);
  assert.ok(anniversary(2026,6,1,"leap",false).error);
  assert.equal(anniversary(2026,6,1,"leap",true).time,convert(2026,6,1,"regular").time);
  assert.equal(anniversary(2025,6,1,"leap",true).time,Date.parse("2025-07-25"));
  assert.equal(countdown(0,0),"오늘");
  assert.equal(countdown(86400000,0),"D-1");
  console.log("Birthday conversion and intercalary checks passed");
}
