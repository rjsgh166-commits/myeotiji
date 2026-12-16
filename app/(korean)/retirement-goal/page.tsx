import Link from "next/link";
import PlanningPage from "../_planning/PlanningPage";
import Planner from "../_planning/Planner";

const title="은퇴 필요자금 계산기 | 몇이지?";
const description="목표 나이까지 생활하려면 얼마를 준비해야 할까요? 목표 생일 직전까지 월별 부족액의 현재가치를 누적해 가장 큰 값을 구합니다. 미래 연금을 미리 쓸 수 없으므로 연금이 생활비보다 많아도 받기 전까지 쓸 돈이 필요해요.";
export const metadata={
  title:{absolute:title}, description, alternates:{canonical:"/retirement-goal"},
  openGraph:{title,description,url:"/retirement-goal"}, twitter:{title,description,card:"summary"}
};

export default function Page(){
  return <PlanningPage
    category="RETIREMENT"
    title="은퇴 필요자금 계산기"
    intro="목표 나이까지 생활하려면 얼마를 준비해야 할까요? 예시 값을 바꾸면 바로 계산돼요."
    calculator={<Planner tool="retirement-goal" keys={["age","end","cost","asset","start","income","other","rate","inflation"]}/>}
  >
    <Link href="/guides/retirement-goal" className="block rounded-2xl bg-blue-50 p-4 font-bold text-blue-800 hover:underline">
      <span className="block text-sm text-blue-700">계산 가이드</span>
      은퇴 후 월 200만원을 쓰려면 얼마를 준비해야 할까? →
    </Link>
    <h2 className="text-lg font-bold text-gray-900">계산 기준과 주의사항</h2>
    <p>목표 생일 직전까지 월별 부족액의 현재가치를 누적해 가장 큰 값을 구합니다. 미래 연금을 미리 쓸 수 없으므로 연금이 생활비보다 많아도 받기 전까지 쓸 돈이 필요해요.</p>
    <p>이 결과는 입력한 조건에 따른 모의 계산입니다. 집값, 의료비 등은 따로 반영되지 않습니다.</p>
    <nav aria-label="관련 계산기" className="grid gap-3 border-t border-gray-200 pt-4 font-bold text-blue-700 sm:grid-cols-2">
      
      <Link href="/retirement-runway">노후자금 소진 시점 계산기 →</Link>
      <Link href="/deposit-monthly">예금 월 이자 계산기 →</Link>
    </nav>
  </PlanningPage>;
}
