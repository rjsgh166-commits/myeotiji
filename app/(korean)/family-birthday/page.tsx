import Link from "next/link";
import Planner from "../_planning/Planner";

const title="환갑·칠순·팔순 계산기 | 몇이지?";
const description="부모님 생신 잔치, 몇 년에 준비할까요? 환갑은 태어난 해에서 60년 뒤입니다. 칠순부터는 전통 세는나이와 만 나이 기준을 모두 표시해요. 가족이 어떤 기준으로 기념하는지 먼저 확인하세요.";
export const metadata={
  title:{absolute:title}, description, alternates:{canonical:"/family-birthday"},
  openGraph:{title,description,url:"/family-birthday"}, twitter:{title,description,card:"summary"}
};

export default function Page(){
  return <main style={{background:"#fff",color:"#112947",colorScheme:"light",maxWidth:740,margin:"0 auto",padding:"24px 16px",fontSize:18,lineHeight:1.65,wordBreak:"keep-all",overflowWrap:"anywhere"}}>
    <Link href="/" style={{color:"#1655ab"}}>← 몇이지? 전체 계산기</Link>
    <h1 style={{fontSize:29,fontWeight:800,lineHeight:1.3,marginBlock:14}}>환갑·칠순·팔순 계산기</h1>
    <p style={{marginBottom:18}}>부모님 생신 잔치, 몇 년에 준비할까요? 양력 생일 기준입니다. 예시 값을 바꾸면 바로 계산돼요.</p>
    <Planner tool="family-birthday" keys={["birth","month","day"]}/>
    <h2 style={{fontWeight:700,marginTop:24}}>계산 기준과 주의사항</h2>
    <p>환갑은 태어난 해에서 60년 뒤입니다. 칠순부터는 전통 세는나이와 만 나이 기준을 모두 표시해요. 가족이 어떤 기준으로 기념하는지 먼저 확인하세요.</p>
    <a style={{color:"#1552aa",textDecoration:"underline"}} href="https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=328507">국립국어원 잔치 나이 안내</a> · 2026.12.16 기준
    <nav style={{display:"grid",marginTop:24,gap:14,color:"#1552aa"}}>
      <Link href="/lunar">음력 생신 날짜 확인하기 →</Link>
      <Link href="/pension-age">국민연금 수령 나이 계산기 →</Link>
      <Link href="/retirement-runway">노후자금 소진 시점 계산기 →</Link>
    </nav>
  </main>;
}
