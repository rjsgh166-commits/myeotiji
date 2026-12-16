import Link from "next/link";
import PlanningPage from "../_planning/PlanningPage";
import Planner from "../_planning/Planner";

const title="환갑·칠순·팔순 계산기 | 몇이지?";
const description="부모님 생신 잔치, 몇 년에 준비할까요? 환갑은 태어난 해에서 60년 뒤입니다. 칠순부터는 전통 세는나이와 만 나이 기준을 모두 표시해요. 가족이 어떤 기준으로 기념하는지 먼저 확인하세요.";
export const metadata={
  title:{absolute:title}, description, alternates:{canonical:"/family-birthday"},
  openGraph:{title,description,url:"/family-birthday"}, twitter:{title,description,card:"summary"}
};

export default function Page(){
  return <PlanningPage
    category="FAMILY"
    title="환갑·칠순·팔순 계산기"
    intro="부모님 생신 잔치, 몇 년에 준비할까요? 양력 생일 기준입니다. 예시 값을 바꾸면 바로 계산돼요."
    calculator={<Planner tool="family-birthday" keys={["birth","month","day"]}/>}
  >
    <Link href="/guides/family-birthday" className="block rounded-2xl bg-blue-50 p-4 font-bold text-blue-800 hover:underline">
      <span className="block text-sm text-blue-700">계산 가이드</span>
      환갑은 만 60세, 칠순은 만 69세에 챙길까? →
    </Link>
    <h2 className="text-lg font-bold text-gray-900">계산 기준과 주의사항</h2>
    <p>환갑은 태어난 해에서 60년 뒤입니다. 칠순부터는 전통 세는나이와 만 나이 기준을 모두 표시해요. 가족이 어떤 기준으로 기념하는지 먼저 확인하세요.</p>
    <a style={{color:"#1552aa",textDecoration:"underline"}} href="https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=328507">국립국어원 잔치 나이 안내</a> · 2026.12.16 기준
    <nav aria-label="관련 계산기" className="grid gap-3 border-t border-gray-200 pt-4 font-bold text-blue-700 sm:grid-cols-2">
      <Link href="/lunar">음력 생신 날짜 확인하기 →</Link>
      <Link href="/pension-age">국민연금 수령 나이 계산기 →</Link>
      <Link href="/retirement-runway">노후자금 소진 시점 계산기 →</Link>
    </nav>
  </PlanningPage>;
}
