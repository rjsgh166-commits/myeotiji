import Link from "next/link";
import Planner from "../_planning/Planner";

const title="국민연금 수령 나이 계산기 | 몇이지?";
const description="내 출생연도라면 몇 살부터 받을 수 있을까요? 일반 노령연금 가입기간 10년 이상을 전제로 한 연령 도달 시점입니다. 실제 첫 입금월은 청구와 자격에 따라 달라집니다. 조기 수령은 소득이 있는 업무에 종사하지 않는 등 요건이 있습니다.";
export const metadata={
  title:{absolute:title}, description, alternates:{canonical:"/pension-age"},
  openGraph:{title,description,url:"/pension-age"}, twitter:{title,description,card:"summary"}
};

export default function Page(){
  return <main style={{background:"#fff",color:"#112947",colorScheme:"light",maxWidth:740,margin:"0 auto",padding:"24px 16px",fontSize:18,lineHeight:1.65,wordBreak:"keep-all",overflowWrap:"anywhere"}}>
    <Link href="/" style={{color:"#1655ab"}}>← 몇이지? 전체 계산기</Link>
    <h1 style={{fontSize:29,fontWeight:800,lineHeight:1.3,marginBlock:14}}>국민연금 수령 나이 계산기</h1>
    <p style={{marginBottom:18}}>내 출생연도라면 몇 살부터 받을 수 있을까요? 예시 값을 바꾸면 바로 계산돼요.</p>
    <Planner tool="pension-age" keys={["birth","month"]}/>
    <h2 style={{fontWeight:700,marginTop:24}}>계산 기준과 주의사항</h2>
    <p>일반 노령연금 가입기간 10년 이상을 전제로 한 연령 도달 시점입니다. 실제 첫 입금월은 청구와 자격에 따라 달라집니다. 조기 수령은 소득이 있는 업무에 종사하지 않는 등 요건이 있습니다.</p>
    <a style={{color:"#1552aa",textDecoration:"underline"}} href="https://www.nps.or.kr/pnsinfo/ntpsklg/getOHAF0056M0.do">국민연금공단 노령연금 안내</a> · 2026.12.16 기준
    <nav style={{display:"grid",marginTop:24,gap:14,color:"#1552aa"}}>
      
      <Link href="/pension-compare">국민연금 조기·연기 비교 계산기 →</Link>
      <Link href="/retirement-runway">노후자금 소진 시점 계산기 →</Link>
    </nav>
  </main>;
}
