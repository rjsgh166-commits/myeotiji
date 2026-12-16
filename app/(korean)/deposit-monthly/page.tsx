import Link from "next/link";
import Planner from "../_planning/Planner";

const title="예금 월 이자 계산기 | 몇이지?";
const description="목돈을 맡기면 세금 떼고 매달 얼마일까요? 연 이자를 12로 나눈 월평균입니다. 만기 지급 상품은 매달 입금되지 않아요. 세후 금액은 일반과세 15.4%를 가정한 근사치로 실제 일수, 원 단위 처리와 종합과세에 따라 달라집니다.";
export const metadata={
  title:{absolute:title}, description, alternates:{canonical:"/deposit-monthly"},
  openGraph:{title,description,url:"/deposit-monthly"}, twitter:{title,description,card:"summary"}
};

export default function Page(){
  return <main style={{background:"#fff",color:"#112947",colorScheme:"light",maxWidth:740,margin:"0 auto",padding:"24px 16px",fontSize:18,lineHeight:1.65,wordBreak:"keep-all",overflowWrap:"anywhere"}}>
    <Link href="/" style={{color:"#1655ab"}}>← 몇이지? 전체 계산기</Link>
    <h1 style={{fontSize:29,fontWeight:800,lineHeight:1.3,marginBlock:14}}>예금 월 이자 계산기</h1>
    <p style={{marginBottom:18}}>목돈을 맡기면 세금 떼고 매달 얼마일까요? 예시 값을 바꾸면 바로 계산돼요.</p>
    <Planner tool="deposit-monthly" keys={["principal","interest","tax","target"]}/>
    <h2 style={{fontWeight:700,marginTop:24}}>계산 기준과 주의사항</h2>
    <p>연 이자를 12로 나눈 월평균입니다. 만기 지급 상품은 매달 입금되지 않아요. 세후 금액은 일반과세 15.4%를 가정한 근사치로 실제 일수, 원 단위 처리와 종합과세에 따라 달라집니다.</p>
    <a style={{color:"#1552aa",textDecoration:"underline"}} href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7703">국세청 이자소득 원천징수세율</a> · 2026.12.16 기준
    <nav style={{display:"grid",marginTop:24,gap:14,color:"#1552aa"}}>
      
      <Link href="/retirement-goal">은퇴 필요자금 계산기 →</Link>
      <Link href="/retirement-runway">노후자금 소진 시점 계산기 →</Link>
    </nav>
  </main>;
}
