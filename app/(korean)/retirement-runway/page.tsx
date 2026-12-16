import Link from "next/link";
import Planner from "../_planning/Planner";

const title="노후자금 소진 시점 계산기 | 몇이지?";
const description="매달 생활비를 꺼내 쓰면 몇 살까지 버틸까요? 입력 나이부터 매월 초 생활비를 빼고 잔액에 수익률을 적용해요. 연금 개시 전 공백도 반영합니다. 잔액이 한 달 치 지출을 처음 감당하지 못하는 나이를 표시해요.";
export const metadata={
  title:{absolute:title}, description, alternates:{canonical:"/retirement-runway"},
  openGraph:{title,description,url:"/retirement-runway"}, twitter:{title,description,card:"summary"}
};

export default function Page(){
  return <main style={{background:"#fff",color:"#112947",colorScheme:"light",maxWidth:740,margin:"0 auto",padding:"24px 16px",fontSize:18,lineHeight:1.65,wordBreak:"keep-all",overflowWrap:"anywhere"}}>
    <Link href="/" style={{color:"#1655ab"}}>← 몇이지? 전체 계산기</Link>
    <h1 style={{fontSize:29,fontWeight:800,lineHeight:1.3,marginBlock:14}}>노후자금 소진 시점 계산기</h1>
    <p style={{marginBottom:18}}>매달 생활비를 꺼내 쓰면 몇 살까지 버틸까요? 예시 값을 바꾸면 바로 계산돼요.</p>
    <Planner tool="retirement-runway" keys={["asset","cost","age","start","income","other","rate","inflation","end"]}/>
    <h2 style={{fontWeight:700,marginTop:24}}>계산 기준과 주의사항</h2>
    <p>입력 나이부터 매월 초 생활비를 빼고 잔액에 수익률을 적용해요. 연금 개시 전 공백도 반영합니다. 잔액이 한 달 치 지출을 처음 감당하지 못하는 나이를 표시해요.</p>
    <p>이 결과는 입력한 조건에 따른 모의 계산입니다. 집값, 의료비 등은 따로 반영되지 않습니다.</p>
    <nav style={{display:"grid",marginTop:24,gap:14,color:"#1552aa"}}>
      
      <Link href="/retirement-goal">은퇴 필요자금 계산기 →</Link>
      <Link href="/pension-age">국민연금 수령 나이 계산기 →</Link>
    </nav>
  </main>;
}
