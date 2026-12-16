"use client";

import {useEffect,useState} from "react";
import ResultShare from "../../_components/ResultShare";
import {anniversary,convert,countdown,dayMs,type CalendarKind,type Day} from "./calendar";

const initial={birth:"1969",month:"5",day:"10"};
const names={birth:"태어난 해",month:"태어난 달",day:"태어난 날"};
const modes: [CalendarKind,string][]=[["solar","양력"],["regular","음력 평달"],["leap","음력 윤달"]];

function koreanToday(){
  return Math.floor((Date.now()+9*3600000)/dayMs)*dayMs;
}

export default function Birthday(){
  const [kind,setKind]=useState<CalendarKind>("solar");
  const [fallback,setFallback]=useState(false);
  const [raw,setRaw]=useState(initial);
  const [today,setToday]=useState<number|null>(null);
  useEffect(()=>{
    const refresh=()=>setToday(koreanToday());
    refresh();
    const timer=setInterval(refresh,30000);
    return ()=>clearInterval(timer);
  },[]);
  const y=Number(raw.birth),m=Number(raw.month),d=Number(raw.day);
  const isSolar=kind==="solar";
  const year=today===null?null:new Date(today).getUTCFullYear();
  const mode=modes.find(([key])=>key===kind)![1];
  const valid=Object.values(raw).every(v=>/^\d+$/.test(v)) && y>=1900 && (!year||y<=year) && m>=1 && m<=12 && d>=1 && d<=(isSolar?31:30);
  const birth:Day=valid?convert(y,m,d,kind):{error:"1900년부터 올해까지의 생년월일을 확인하세요."};
  const error="error" in birth?birth.error:today!==null && birth.time>today?"미래 생년월일입니다. 날짜를 확인하세요.":"";
  const get=(n:number)=>anniversary(n,m,d,kind,fallback);
  const rows=error?[]:[60,69,79,89].map((offset,i)=>({
    label:["환갑","칠순","팔순","구순"][i],
    day:get(y+offset),
    alternative:i?get(y+offset+1):null,
    age:i?offset+1:60
  }));
  const text=(day:Day)=>"error" in day?day.error:day.text;
  let next:Day|undefined;
  if(!error && today!==null && year!==null){
    // The previous lunar year's 12th month can fall in January or February.
    for(let n=Math.max(y+1,year-1);n<=(isSolar?year+8:2050);n++){
      const day=get(n);
      if("time" in day && day.time>=today){next=day;break;}
    }
  }
  const dateLine=(day:Day)=><>
    <strong className="text-xl font-black text-gray-900">{text(day)}</strong>
    {"time" in day && today!==null && <span className="font-bold">{countdown(day.time,today)}</span>}
  </>;
  return <>
    <div className="mt-8 grid items-start gap-5 lg:grid-cols-[1fr_1.05fr]">
      <section aria-label="계산 조건" className="min-w-0 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-gray-200 sm:p-6">
        <a href="#planning-result" className="mb-4 inline-block py-2 font-bold text-blue-700 underline">계산 결과 바로 보기 ↓</a>
        <fieldset className="mb-5">
          <legend className="mb-2 font-bold">생년월일 기준</legend>
          <div className="flex flex-wrap gap-1 rounded-2xl bg-slate-100 p-1">
            {modes.map(([key,label])=><button key={key} type="button" aria-pressed={kind===key}
              className={"min-h-12 flex-auto cursor-pointer rounded-xl px-2 font-bold "+(kind===key?"bg-blue-600 text-white":"text-slate-700")}
              onClick={()=>{setKind(key);setFallback(false)}}>{label}</button>)}
          </div>
        </fieldset>
        {kind==="leap" && <button type="button" aria-pressed={fallback}
          className="mb-4 min-h-12 w-full rounded-xl border border-blue-200 p-3 text-left font-bold text-blue-800"
          onClick={()=>setFallback(!fallback)}>{fallback?"✓ 선택됨 · ":"선택 안 함 · "}윤달이 없는 해에만 평달로 챙기기</button>}
        <p className="mb-4 text-slate-600">{isSolar?"양력으로 태어난 날짜를 입력하세요.":"음력 출생 연도와 월·일을 입력하세요. 결과는 달력에 표시할 양력 날짜입니다."}</p>
        <div className="grid gap-4">
          {(Object.keys(initial) as (keyof typeof initial)[]).map(key=><label key={key} className="block font-bold">
            {names[key]} ({mode})
            <input id={key} inputMode="numeric" maxLength={key==="birth"?4:2} value={raw[key]}
              className="mt-2 block w-full rounded-2xl border border-gray-300 bg-white px-4 py-3.5 font-semibold text-[#102542] outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
              style={{fontSize:18}} onFocus={e=>e.currentTarget.select()}
              onChange={e=>setRaw({...raw,[key]:e.target.value})}/>
          </label>)}
        </div>
        {!isSolar && "time" in birth && <p className="mt-4 text-blue-800">양력 출생일 · {birth.text}</p>}
        {error && <p className="mt-3 text-red-800">{error}</p>}
        <button type="button" className="mt-5 min-h-12 w-full rounded-2xl bg-gray-100 font-bold text-gray-700" onClick={()=>{setKind("solar");setFallback(false);setRaw(initial)}}>예시로 초기화</button>
      </section>
      <section id="planning-result" tabIndex={-1} aria-label="계산 결과" aria-live="polite"
        className="min-w-0 scroll-mt-32 space-y-4 rounded-3xl bg-white p-4 leading-7 text-gray-700 shadow-sm ring-1 ring-gray-200 sm:p-6">
        {error?<p role="alert">{error}</p>:<>
          {next?<div className="planning-value grid gap-1 rounded-2xl p-4">
            <span>다가오는 생신 · 양력</span>{dateLine(next)}
          </div>:<p>{today===null?"생신 날짜":"지원 범위 안에 다음 생신이 없습니다."}</p>}
          <p>{mode} {m}월 {d}일 기준 · 한국 시간</p>
          {rows.map(r=><div key={r.label} className="grid gap-1 rounded-2xl border border-gray-200 p-4">
            <span className="font-bold text-blue-700">{r.label} · {r.alternative?"세는나이 ":"만 "}{r.age}세</span>
            {dateLine(r.day)}
            {r.alternative && <p className="mt-2 border-t border-gray-100 pt-2">{isSolar?"만 "+r.age+"세 생일":"출생 "+r.age+"년 뒤 음력 생신"}<br/>{text(r.alternative)}</p>}
          </div>)}
        </>}
      </section>
    </div>
    {!error && <ResultShare path="/family-birthday" title={"생신 일정 · "+mode+" 기준 (양력 날짜)"}
      lines={[...(next?[{label:"다음 생신",value:text(next)}]:[]),...rows.map(r=>({label:r.label,value:text(r.day)}))]}/>}
  </>;
}
