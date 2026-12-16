import { deposit, pensionAge, pensionComparison, retirement, type Values } from "./model";

const won=(n:number)=>Math.round(n).toLocaleString("ko-KR")+"원";
const age=(months:number)=>Math.floor(months/12)+"세"+(months%12?" "+months%12+"개월":"");
const label=(text:string,value:string)=><div className="planning-value grid gap-1 rounded-2xl border border-gray-200 p-4" key={text}>
  <span className="font-semibold">{text}</span><strong className="text-xl font-black text-gray-900 tabular-nums">{value}</strong></div>;

export default function Results({tool,v}:{tool:string;v:Values}){
  const normal=pensionAge(v.birth);
  if(tool==="deposit-monthly"){
    const {gross,net,annual,required}=deposit(v.principal*10000,v.interest,v.tax,v.target*10000);
    return <>{label("세후 월평균",won(net))}{label("세전 월평균",won(gross))}
      {label("세후 연 이자",won(annual))}
      {label("목표 월 이자에 필요한 원금",required!==null?required.toLocaleString("ko-KR")+"원":"세후 이율이 0%라 목표 달성 불가")}
      <p>원금 × 연 금리 ÷ 12에서 세금을 차감합니다. 연 이자와 월평균은 각각 원 단위로 반올림합니다. 역산한 원금은 원 단위로 올립니다.</p></>;
  }
  if(tool==="family-birthday"){
    const birthday=(year:number)=>{
      const d=new Date(Date.UTC(year,v.month-1,v.day));
      return d.getUTCMonth()!==v.month-1?year+"년 · 2월 29일 없음":
        year+"년 "+v.month+"월 "+v.day+"일 ("+"일월화수목금토"[d.getUTCDay()]+")";
    };
    if(new Date(Date.UTC(v.birth,v.month-1,v.day)).getUTCMonth()!==v.month-1)
      return <p role="alert">태어난 해에 없는 날짜예요. 월과 일을 확인하세요.</p>;
    return <>{label("환갑 · 만 60세",birthday(v.birth+60))}
      {["칠순","팔순","구순"].map((title,i)=>{
        const n=70+i*10;
        return <div key={title}>{label(title+" · 세는나이 "+n+"세",birthday(v.birth+n-1))}
        <p>만 {n}세 생일은 {birthday(v.birth+n)}</p></div>;
      })}</>;
  }
  if(tool==="pension-age"){
    const when=(n:number)=>"만 "+n+"세 · "+(v.birth+n)+"년 "+v.month+"월";
    return <>{label("정상 수령 연령 도달",when(normal))}
      {label("조기 수령 최저 연령",when(normal-5))}
      {label("5년 전액 연기 기준",when(normal+5))}
      <p>1952년생까지 60세, 1953~56년생 61세, 1957~60년생 62세, 1961~64년생 63세, 1965~68년생 64세, 1969년생부터 65세입니다.</p></>;
  }
  if(tool==="pension-compare"){
    const base=v.base*10000, y=v.years;
    const {early,late,normalCatch,lateCatch}=pensionComparison(base,y);
    return <>{label("조기 · 만 "+(normal-y)+"세부터 매월",won(early))}
      {label("정상 · 만 "+normal+"세부터 매월",won(base))}
      {label("연기 · 만 "+(normal+y)+"세부터 매월",won(late))}
      {label("정상 누적액이 조기 이상이 되는 때",age(normal*12+normalCatch))}
      {label("연기 누적액이 정상 이상이 되는 때",age(normal*12+lateCatch))}
      <p>각 개시 나이부터 한 달씩 경과한 기준입니다. 생일 직전까지 받은 총액을 비교하세요.</p>
      {[70,75,80,85].map(n=><details key={n}><summary style={{cursor:"pointer",paddingBlock:10}}>{n}세까지 누적액</summary>
        {label("조기",won((n-normal+y)*12*early))}{label("정상",won((n-normal)*12*base))}
        {label("연기",won((n-normal-y)*12*late))}</details>)}</>;
  }
  if(v.end<=v.age) return <p role="alert">목표 나이를 시작 나이보다 높게 입력하세요.</p>;
  const goal=tool==="retirement-goal";
  const result=retirement(v);
  const duration=(m:number)=>m<0?v.end+"세 생일 직전까지 충당 가능":age(v.age*12+m)+"부터 부족";
  const value=goal?won(result.needed*10000):duration(result.exhausted);
  const max=Math.max(1,...result.balance);
  return <>{label(goal?"시작 시점에 필요한 자금":"생활비가 처음 부족해지는 시점",value)}
    {goal?label(result.needed>v.asset?"추가로 필요한 금액":"여유 자금",won(Math.abs(result.needed-v.asset)*10000)):
      label("목표 나이까지 필요한 원금",won(result.needed*10000))}
    {[-10,10].filter(d=>d+v.cost>0).map(d=>{
      const r=retirement(v,d);
      return label("월 생활비 "+(v.cost+d)+"만원이면",goal?won(r.needed*10000):duration(r.exhausted));
    })}
    <h2 style={{fontWeight:700,marginTop:20}}>입력한 보유액 기준 잔액</h2>
    {result.balance.map((amount,i)=> (i%5===0||i===result.balance.length-1)&&
      (result.exhausted<0||i*12<=result.exhausted)?<div key={i} style={{marginTop:10}}>
        {v.age+i}세 · {won(amount*10000)}
        <div style={{background:"#dae5f3"}}><div style={{width:(100*amount/max)+"%",background:"#2463da",height:9}}/></div>
      </div>:null)}
    <p>생활비는 물가에 따라 매월 변하고 연금과 기타 수입은 고정합니다. 남는 돈은 재투자하며 세후 수익률은 일정하다고 가정해요. 필요자금은 만원 단위 올림입니다.</p></>;
}
