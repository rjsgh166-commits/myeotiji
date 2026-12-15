"use client";

import { useRef, useState } from "react";

const tools = [
  ["compound","복리"], ["savings-interest","적금 이자"], ["loan","대출이자"],
  ["discount","할인율"], ["days","디데이"], ["stock-average","주식 평단"]
];
const heights = [530,530,530,530,490,530];

export default function Builder() {
  const [index,setIndex] = useState(0);
  const [dark,setDark] = useState(false);
  const [notice,setNotice] = useState("");
  const [manual,setManual] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);
  const [id,label] = tools[index];
  const title = label + " 계산기";
  const src = "https://myeotiji.kr/widget.html?tool=" + id + "&theme=" + (dark ? "dark" : "light");
  const code = `<iframe src="${src.replace("&","&amp;")}" title="${title} | 몇이지?" width="100%" height="${heights[index]}" style="display:block;max-width:600px;border:0;margin:0 auto" loading="lazy" referrerpolicy="no-referrer" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"></iframe>`;
  function reset(){ setManual(""); setNotice(""); }
  async function copy(link: boolean) {
    reset();
    const value = link ? "https://myeotiji.kr/" + id : code;
    try {
      await navigator.clipboard.writeText(value);
      setNotice(link ? "계산기 링크를 복사했어요." : "삽입 코드를 복사했어요.");
    } catch {
      if(link) setManual(value);
      else { field.current?.focus(); field.current?.select(); }
      setNotice("아래 선택 영역을 직접 복사해 주세요.");
    }
  }
  const choice = (yes: boolean) => "min-h-11 rounded-xl border px-2 text-sm font-semibold " + (yes ? "border-blue-600 bg-blue-50 text-blue-800" : "border-slate-200 bg-white text-slate-700 hover:border-blue-400");
  return <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
    <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
      <fieldset><legend className="mb-3 font-bold">계산기 선택</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {tools.map(([key,name],i)=><button key={key} type="button" aria-pressed={index===i} className={choice(index===i)} onClick={()=>{reset();setIndex(i)}}>{name}</button>)}
        </div>
      </fieldset>
      <fieldset className="mt-6"><legend className="mb-3 font-bold">테마</legend>
        <div className="grid grid-cols-2 gap-2">
          {[false,true].map(v=><button type="button" key={String(v)} className={choice(dark===v)} aria-pressed={dark===v} onClick={()=>{reset();setDark(v)}}>{v?"어둡게":"밝게"}</button>)}
        </div>
      </fieldset>
      <label className="mt-6 block font-bold" htmlFor="embed-code">HTML 삽입 코드</label>
      <textarea id="embed-code" ref={field} readOnly value={code} onFocus={e=>e.currentTarget.select()} className="mt-3 h-24 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs leading-5 break-all text-slate-600" />
      <button type="button" className="mt-3 w-full rounded-xl bg-blue-700 px-4 py-3 font-bold text-white hover:bg-blue-800" onClick={()=>copy(false)}>삽입 코드 복사</button>
      <button type="button" className="w-full py-3 text-sm font-semibold text-blue-700" onClick={()=>copy(true)}>계산기 링크 복사</button>
      <div role="status" className="text-center text-sm text-blue-800">{notice}</div>
      {manual && <input aria-label="계산기 링크" className="w-full p-2" readOnly autoFocus onFocus={e=>e.currentTarget.select()} value={manual} />}
    </div>
    <section className="min-w-0">
      <h2 className="mb-3 font-bold">미리보기 <span className="ml-2 text-sm font-normal text-slate-500">숫자를 바꿔 보세요</span></h2>
      <iframe title={title+" 미리보기"} src={src.slice("https://myeotiji.kr".length)} width="100%" height={heights[index]} referrerPolicy="no-referrer" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" className="block border-0" />
    </section>
  </div>;
}
