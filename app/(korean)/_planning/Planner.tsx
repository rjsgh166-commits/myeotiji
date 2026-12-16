"use client";
import {useState} from "react";
import Results from "./Results";
import type {Values} from "./model";

const fields:Record<string,[string,number,number,number,number?]>={
  principal:["예금 원금 (만원)",10000,1,10000000],
  interest:["연 금리 (%)",3,0,100,3],
  tax:["세율 (%)",15.4,0,100,2],
  target:["원하는 세후 월 이자 (만원)",100,1,10000],
  birth:["태어난 해",1969,1900,new Date().getUTCFullYear()],
  month:["태어난 달",5,1,12],
  day:["태어난 날 (양력)",10,1,31],
  base:["정상 월 연금액 (만원)",100,1,10000],
  years:["앞당기거나 미룰 기간 (년)",5,1,5],
  age:["계산 시작 나이 (만)",65,18,109],
  end:["목표 나이 (만)",90,19,110],
  asset:["시작 시 보유자금 (만원)",20000,0,10000000],
  cost:["월 생활비 (만원)",200,1,100000],
  start:["연금을 받기 시작하는 나이 (만)",65,18,110],
  income:["월 연금 (만원)",100,0,100000],
  other:["매월 기타 수입 (만원)",0,0,100000],
  rate:["세후 연 수익률 (%)",0,-10,15,2],
  inflation:["연 물가상승률 (%)",0,0,10,2],
};
export default function Planner({tool,keys}:{tool:string;keys:string[]}){
  const [raw,setRaw]=useState<Record<string,string>>({});
  const v:Values={};
  const errors:string[]=[];
  const inputs=keys.map(k=>{
    const [name,initial,min,max,precision=0]=fields[k];
    const val=raw[k]??String(initial);
    const valid=/^-?\d+(\.\d+)?$/.test(val)&&Number(val)>=min&&Number(val)<=max&&
      (val.split(".")[1]?.length??0)<=precision;
    if(!valid) errors.push(name);
    v[k]=Number(val);
    const set=(x:string)=>setRaw(old=>({...old,[k]:x}));
    return <div key={k} style={{minWidth:0}}>
      <label>{name}
        <input style={{display:"block",background:"white",color:"#102542",width:"100%",fontSize:20,padding:"10px",borderRadius:10,border:"1px solid #8297b4"}}
          value={val} id={k} aria-invalid={!valid} maxLength={k==="birth"?4:undefined}
          inputMode={min<0?"text":precision?"decimal":"numeric"} onChange={e=>set(e.target.value)} onFocus={e=>e.currentTarget.select()}/>
      </label>
      {!valid?<span style={{color:"#a21a12"}}>{min}~{max} 범위의 {precision?"소수 "+precision+"자리 이내 숫자":"정수"}를 입력하세요.</span>:
      name.includes("만원")?<small>{(v[k]*10000).toLocaleString("ko-KR")}원</small>:null}
      {["principal","asset"].includes(k)&&<div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
        {[1,3,5].map(n=><button type="button" key={n} style={{padding:9,cursor:"pointer",background:"#e5efff",borderRadius:8}} onClick={()=>set(String(n*10000))}>{n}억원</button>)}
      </div>}
    </div>;
  });
  return <>
    <a href="#planning-result" style={{display:"inline-block",marginBottom:16,color:"#174fa1",textDecoration:"underline",paddingBlock:8}}>계산 결과 바로 보기 ↓</a>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,240px),1fr))",gap:16}}>{inputs}</div>
    <button type="button" style={{cursor:"pointer",paddingBlock:14,color:"#174fa1",textDecoration:"underline"}} onClick={()=>setRaw({})}>예시로 초기화</button>
    <section id="planning-result" tabIndex={-1} aria-live="polite" style={{scrollMarginTop:90,background:"#eff6ff",padding:18,borderRadius:18}}>
      {errors.length?<p>{errors[0]} 입력값을 확인하세요.</p>:<Results tool={tool} v={v}/>}
    </section>
  </>;
}
