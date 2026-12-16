import Link from "next/link";
import Planner from "../_planning/Planner";

const title="국민연금 조기·연기 비교 계산기 | 몇이지?";
const description="먼저 받을 때와 늦게 받을 때 누적액은 언제 역전될까요? 조기 수령은 연 6% 감액, 전액 연기는 연 7.2% 가산으로 계산합니다. 가입기간 10년 이상에 조기 수령의 소득 요건 등을 충족한다고 가정합니다. 부양가족연금, 세금, 물가와 추가 가입은 제외한 단순 비교입니다.";
export const metadata={
  title:{absolute:title}, description, alternates:{canonical:"/pension-compare"},
  openGraph:{title,description,url:"/pension-compare"}, twitter:{title,description,card:"summary"}
};

export default function Page(){
  return <main style={{background:"#fff",color:"#112947",colorScheme:"light",maxWidth:740,margin:"0 auto",padding:"24px 16px",fontSize:18,lineHeight:1.65,wordBreak:"keep-all",overflowWrap:"anywhere"}}>
    <Link href="/" style={{color:"#1655ab"}}>← 몇이지? 전체 계산기</Link>
    <h1 style={{fontSize:29,fontWeight:800,lineHeight:1.3,marginBlock:14}}>국민연금 조기·연기 비교 계산기</h1>
    <p style={{marginBottom:18}}>먼저 받을 때와 늦게 받을 때 누적액은 언제 역전될까요? 예시 값을 바꾸면 바로 계산돼요.</p>
    <Planner tool="pension-compare" keys={["birth","base","years"]}/>
    <h2 style={{fontWeight:700,marginTop:24}}>계산 기준과 주의사항</h2>
    <p>조기 수령은 연 6% 감액, 전액 연기는 연 7.2% 가산으로 계산합니다. 가입기간 10년 이상에 조기 수령의 소득 요건 등을 충족한다고 가정합니다. 부양가족연금, 세금, 물가와 추가 가입은 제외한 단순 비교입니다.</p>
    <a style={{color:"#1552aa",textDecoration:"underline"}} href="https://www.nps.or.kr/pnsinfo/ntpsklg/getOHAF0056M0.do">국민연금공단 노령연금 안내</a> · 2026.12.16 기준
    <nav style={{display:"grid",marginTop:24,gap:14,color:"#1552aa"}}>
      
      <Link href="/pension-age">국민연금 수령 나이 계산기 →</Link>
      <Link href="/retirement-goal">은퇴 필요자금 계산기 →</Link>
    </nav>
  </main>;
}
