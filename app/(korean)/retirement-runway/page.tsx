import Link from "next/link";
import PlanningPage from "../_planning/PlanningPage";
import Planner from "../_planning/Planner";

const title="노후자금 소진 시점 계산기 | 몇이지?";
const description="매달 생활비를 꺼내 쓰면 몇 살까지 버틸까요? 입력 나이부터 매월 초 생활비를 빼고 잔액에 수익률을 적용해요. 연금 개시 전 공백도 반영합니다. 잔액이 한 달 치 지출을 처음 감당하지 못하는 나이를 표시해요.";
export const metadata={
  title:{absolute:title}, description, alternates:{canonical:"/retirement-runway"},
  openGraph:{title,description,url:"/retirement-runway"}, twitter:{title,description,card:"summary"}
};

export default function Page(){
  return <PlanningPage
    category="RETIREMENT"
    title="노후자금 소진 시점 계산기"
    intro="매달 생활비를 꺼내 쓰면 몇 살까지 버틸까요? 예시 값을 바꾸면 바로 계산돼요."
    calculator={<Planner tool="retirement-runway" keys={["asset","cost","age","start","income","other","rate","inflation","end"]}/>}
  >
    <Link href="/guides/retirement-runway" className="block rounded-2xl bg-blue-50 p-4 font-bold text-blue-800 hover:underline">
      <span className="block text-sm text-blue-700">계산 가이드</span>
      노후자금 1억·3억·5억원은 몇 년 동안 쓸 수 있을까? →
    </Link>
    <h2 className="text-lg font-bold text-gray-900">계산 기준과 주의사항</h2>
    <p>입력 나이부터 매월 초 생활비를 빼고 잔액에 수익률을 적용해요. 연금 개시 전 공백도 반영합니다. 잔액이 한 달 치 지출을 처음 감당하지 못하는 나이를 표시해요.</p>
    <p>이 결과는 입력한 조건에 따른 모의 계산입니다. 집값, 의료비 등은 따로 반영되지 않습니다.</p>
    <nav aria-label="관련 계산기" className="grid gap-3 border-t border-gray-200 pt-4 font-bold text-blue-700 sm:grid-cols-2">
      
      <Link href="/retirement-goal">은퇴 필요자금 계산기 →</Link>
      <Link href="/pension-age">국민연금 수령 나이 계산기 →</Link>
    </nav>
  </PlanningPage>;
}
