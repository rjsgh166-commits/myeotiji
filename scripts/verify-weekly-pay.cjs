// Exercise the actual client component with a fixed clock and the server HTML.
// Hosted production builds set NODE_ENV=production; React.act is test-only.
process.env.NODE_ENV = "test";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const React = require("react");
const { JSDOM } = require("jsdom");

const dom = new JSDOM("<!doctype html><html><body></body></html>", { url: "https://myeotiji.kr/weekly-pay" });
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
const { defaultWageYear, minimumWageSelection, WAGE_2027_START } = require("../app/(korean)/weekly-pay/rules.ts");
const WeeklyPay = require("../app/(korean)/weekly-pay/page.tsx").default;
const realNow = Date.now;
let now = WAGE_2027_START - 1;
Date.now = () => now;
assert.equal(new Date(WAGE_2027_START).toISOString(), "2026-12-31T15:00:00.000Z");
assert.equal(defaultWageYear(), 2026);
assert.deepEqual(minimumWageSelection(2026), {year: 2026, hourlyWage: "10,320"});
assert.equal(defaultWageYear(WAGE_2027_START), 2027);
assert.deepEqual(minimumWageSelection(2027), {year: 2027, hourlyWage: "10,700"});

const head = React.createElement(WeeklyPay);
const markup = renderToString(head);
assert(JSDOM.fragment(markup).textContent.includes("2026년 계산 기준"));
assert(!markup.includes("현재 적용"));
const errors = [];
async function mount() {
  const host = document.createElement("div");
  host.innerHTML = markup;
  document.body.appendChild(host);
  let root;
  await act(async () => {
    root = hydrateRoot(host, head, {onRecoverableError: error => errors.push(error)});
  });
  return {host, root};
}
function check(host, year, hourly, pay) {
  assert.equal(host.querySelector('input[inputmode="numeric"]').value, hourly);
  assert(host.textContent.includes(year+"년 계산 기준"), host.textContent);
  assert(host.textContent.includes("예상 주휴수당"+pay+"원"), host.textContent);
}
function yearButton(host, year) {
  return [...host.querySelectorAll("button")].find(b => b.textContent.startsWith(year+"년"));
}
(async () => {
  const before = await mount();
  check(before.host, 2026, "10,320", "41,280");
  now = WAGE_2027_START;
  await act(async () => window.dispatchEvent(new window.Event("focus")));
  check(before.host, 2027, "10,700", "42,800");
  await act(async () => before.root.unmount());
  before.host.remove();

  const after = await mount();
  check(after.host, 2027, "10,700", "42,800");
  await act(async () => yearButton(after.host, 2026).click());
  check(after.host, 2026, "10,320", "41,280");
  const input = after.host.querySelector('input[inputmode="numeric"]');
  await act(async () => {
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set.call(input, "12000");
    input.dispatchEvent(new window.Event("input", {bubbles:true}));
  });
  check(after.host, 2026, "12,000", "48,000");
  await act(async () => window.dispatchEvent(new window.Event("focus")));
  check(after.host, 2026, "12,000", "48,000");
  await act(async () => yearButton(after.host, 2027).click());
  check(after.host, 2027, "10,700", "42,800");
  await act(async () => after.root.unmount());
  assert.equal(errors.length, 0, String(errors[0]));
  console.log("PASS: KST year boundary, hydration, both wage years, manual selection and hourly wage retained");
})().catch(error => { console.error(error); process.exitCode = 1; })
.finally(() => { Date.now = realNow; dom.window.close(); Module._load = originalLoad; });
