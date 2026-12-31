// Exercise the actual client component with a fixed clock and the server HTML.
// Hosted production builds set NODE_ENV=production; React.act is test-only.
process.env.NODE_ENV = "test";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const React = require("react");
const { JSDOM } = require("jsdom");

const dom = new JSDOM("<!doctype html><html><body></body></html>", { url: "https://myeotiji.kr/salary" });
global.window = dom.window;
global.document = dom.window.document;
global.sessionStorage = dom.window.sessionStorage;
global.IS_REACT_ACT_ENVIRONMENT = true;
const { hydrateRoot } = require("react-dom/client");
const { renderToString } = require("react-dom/server");
const { act } = React;
const Module = require("node:module");
const originalLoad = Module._load;
Module._load = function(id, ...args) {
  if (id === "next/link") return ({ href, children, ...props }) => React.createElement("a", { href, ...props }, children);
  if (id.includes("_components/ResultActionBar")) return p => React.createElement("div", {"data-share-title":p.shareTitle,"data-share-text":p.shareText,"data-image":JSON.stringify(p.image)},p.children);
  if (id.includes("_components/SaveCalculationButton")) return p => React.createElement("button",{"data-saved-state":JSON.stringify(p.state),"data-saved-title":p.title},"저장");
  if (id.includes("_components/")) return () => null;
  return originalLoad.call(this, id, ...args);
};
require.extensions[".ts"] = require.extensions[".tsx"] = (mod, file) => {
  mod._compile(ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText, file);
};
const {calculateSalary,defaultSalaryPeriod,restoredSalaryPeriod}=require("../app/(korean)/salary/rules.ts");
const Salary=require("../app/(korean)/salary/page.tsx").default;
const boundary=Date.UTC(2026,11,31,15);
const realNow=Date.now;let now=boundary-1;Date.now=()=>now;
assert.equal(defaultSalaryPeriod(),"2026H2");
assert.equal(defaultSalaryPeriod(boundary),"2027H1");
assert.equal(restoredSalaryPeriod(undefined,true),"2026H2");
assert.equal(restoredSalaryPeriod("2027H1",true),"2027H1");
assert.equal(restoredSalaryPeriod("2028",false),null);
const calc=(a,tf=20,period="2027H1")=>calculateSalary(a,tf,1,0,period);
const old=calc(5000,20,"2026H2");
assert.equal(Math.round(old.netSalary),3571533);
assert.equal(old.totalDeduction,595134);
const next=calc(5000);
assert.equal(next.nationalPension,198300);
assert.equal(next.healthInsurance,142600);
assert.equal(next.longTermCare,19820);
assert.equal(next.employmentInsurance,39660);
assert.equal(next.incomeTax,old.incomeTax);
assert.equal(next.localIncomeTax,old.localIncomeTax);
assert.equal(Math.round(next.netSalary),3556607);
const monthly3m=calc(3600,0);
assert.equal(monthly3m.nationalPension,150000);
assert.equal(monthly3m.healthInsurance,107850);
assert.equal(monthly3m.longTermCare,14990);
assert.equal(monthly3m.employmentInsurance,30000);
const low=calc(120,0);assert.equal(low.nationalPension,20500);assert.equal(low.healthInsurance,10080);
const high=calc(240000,0);assert.equal(high.nationalPension,329500);
const veryHigh=calc(2400000,0);assert.equal(veryHigh.healthInsurance,4715790);
assert.equal(calc(0,0).totalDeduction,0);
const head=React.createElement(Salary);const markup=renderToString(head);const errors=[];
async function mount(state){
 if(state) sessionStorage.setItem("myeotiji:calculation-transfer:v1",JSON.stringify({target:"/salary",data:state,createdAt:Date.now()}));
 const host=document.createElement("div");host.innerHTML=markup;document.body.appendChild(host);
 let root;await act(async()=>{root=hydrateRoot(host,head,{onRecoverableError:e=>errors.push(e)});});
 return {host,root};
}
function check(host,period,label,value){
 const select=host.querySelector('select[aria-label="급여 계산 기준 기간"]');
 assert.equal(select.value,period);assert(host.textContent.includes(label+" 기준"));
 assert(host.textContent.includes(value+"원"),host.textContent);
 assert(host.querySelector("[data-share-title]").dataset.shareTitle.includes(label));
 assert(host.querySelector("[data-share-text]").dataset.shareText.includes(label));
 assert(JSON.parse(host.querySelector("[data-image]").dataset.image).eyebrow.includes(label));
 assert.equal(JSON.parse(host.querySelector("[data-saved-state]").dataset.savedState).salaryPeriod,period);
 return select;
}
(async()=>{
 let x=await mount();check(x.host,"2026H2","2026년 7~12월","3,571,533");
 now=boundary;await act(async()=>window.dispatchEvent(new window.Event("focus")));
 const select=check(x.host,"2027H1","2027년 1~6월","3,556,607");
 await act(async()=>{select.value="2026H2";select.dispatchEvent(new window.Event("change",{bubbles:true}));});
 check(x.host,"2026H2","2026년 7~12월","3,571,533");
 await act(async()=>window.dispatchEvent(new window.Event("focus")));check(x.host,"2026H2","2026년 7~12월","3,571,533");
 await act(async()=>{select.value="2027H1";select.dispatchEvent(new window.Event("change",{bubbles:true}));});
 await act(async()=>[...x.host.querySelectorAll("button")].find(b=>b.textContent==="연봉 비교").click());
 check(x.host,"2027H1","2027년 1~6월","3,556,607");
 assert(JSON.parse(x.host.querySelector("[data-saved-state]").dataset.savedState).view==="compare");
 await act(async()=>x.root.unmount());
 x=await mount({view:"single",annualSalary:5000,monthlyTaxFree:20,familyCount:1,childrenCount:0});
 check(x.host,"2026H2","2026년 7~12월","3,571,533");await act(async()=>x.root.unmount());
 x=await mount({salaryPeriod:"2027H1",view:"compare",annualSalary:5000,compareSalary:5500,monthlyTaxFree:20,familyCount:1,childrenCount:0});
 check(x.host,"2027H1","2027년 1~6월","3,556,607");await act(async()=>x.root.unmount());
 assert.equal(errors.length,0,String(errors[0]));
 console.log("PASS: 2026 preserved, 2027 premium amounts, bounds/rounding, KST default, compare and saved state, sharing and hydration");
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>{Date.now=realNow;dom.window.close();Module._load=originalLoad;});
