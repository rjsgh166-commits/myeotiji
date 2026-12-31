// Exercise the actual client component with a fixed clock and the server HTML.
// Hosted production builds set NODE_ENV=production; React.act is test-only.
process.env.NODE_ENV = "test";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const React = require("react");
const { JSDOM } = require("jsdom");

const dom = new JSDOM("<!doctype html><html><body></body></html>", { url: "https://myeotiji.kr/unemployment" });
global.window = dom.window;
global.document = dom.window.document;
global.IS_REACT_ACT_ENVIRONMENT = true;
const { hydrateRoot } = require("react-dom/client");
const { renderToString } = require("react-dom/server");
const { act } = React;
const Module = require("node:module");
const originalLoad = Module._load;
Module._load = function(id, ...args) {
  if (id === "next/link") return ({ href, children, ...props }) => React.createElement("a", { href, ...props }, children);
  if (id.includes("_components/RelatedCalculators")) return () => null;
  return originalLoad.call(this, id, ...args);
};
require.extensions[".ts"] = require.extensions[".tsx"] = (mod, file) => {
  mod._compile(ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText, file);
};
const { defaultSeparationYear, UNEMPLOYMENT_RULES, calculateUnemployment } = require("../app/(korean)/unemployment/rules.ts");
const Component = require("../app/(korean)/unemployment/page.tsx").default;
const boundary = Date.UTC(2026, 11, 31, 15);
const realNow = Date.now;
let now = boundary - 1;
Date.now = () => now;
assert.equal(defaultSeparationYear(), 2026);
assert.equal(defaultSeparationYear(boundary), 2027);
assert.equal(UNEMPLOYMENT_RULES[2027].upper, 70568.64);
function calc(year, wage, hours, senior=false, period="3to5") {return calculateUnemployment(year,wage,91,hours,senior,period);}
for (const [year,wage,hours,want,expectedTotal] of [
  [2026,9000000,8,66048,11888640], [2026,30000000,8,68100,12258000],
  [2027,9000000,8,68480,12326400], [2027,30000000,8,70568,12702240],
  [2026,1000000,4,33024,5944320], [2027,1000000,4,34240,6163200],
  [2027,30000000,4,70568,12702240], [2027,1000000,1,8560,1540800],
]) { const r=calc(year,wage,hours); assert.equal(r.daily,want); assert.equal(r.total,expectedTotal); }
assert.equal(calc(2027,30000000,8,true,"over10").duration,270);
assert.equal(calc(2027,30000000,8).exactDaily,70568.64);
assert.equal(calculateUnemployment(2027,0,91,8,false,"under1"),null);
const head=React.createElement(Component);
const markup=renderToString(head);
const errors=[];
async function mount(){
  const host=document.createElement("div");host.innerHTML=markup;document.body.appendChild(host);
  let root;await act(async()=>{root=hydrateRoot(host,head,{onRecoverableError:e=>errors.push(e)});});
  return {host,root};
}
function check(host,year,result){
  assert.equal(host.querySelector('select[aria-label="이직일 기준 연도"]').value,String(year));
  assert(host.textContent.includes(year+"년 이직자 계산 기준"));
  assert(host.textContent.includes("1일 예상 구직급여"+result+"원"),host.textContent);
}
(async()=>{
 const x=await mount();check(x.host,2026,"66,048");
 now=boundary;await act(async()=>window.dispatchEvent(new window.Event("focus")));check(x.host,2027,"68,480");
 const select=x.host.querySelector('select[aria-label="이직일 기준 연도"]');
 await act(async()=>{select.value="2026";select.dispatchEvent(new window.Event("change",{bubbles:true}));});
 check(x.host,2026,"66,048");
 await act(async()=>window.dispatchEvent(new window.Event("focus")));check(x.host,2026,"66,048");
 await act(async()=>{select.value="2027";select.dispatchEvent(new window.Event("change",{bubbles:true}));});
 check(x.host,2027,"68,480");
 assert(x.host.textContent.includes("산식상 70,568.64원"));
 assert(x.host.textContent.includes("원 미만을 버려 계산"));
 await act(async()=>x.root.unmount());assert.equal(errors.length,0,String(errors[0]));
 console.log("PASS: exact 2027 cap, historical bounds, 2027 low/high estimates, 4h and 1h, KST boundary, manual year selection and hydration");
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>{Date.now=realNow;dom.window.close();Module._load=originalLoad;});
