import Link from "next/link";
import PlanningPage from "../_planning/PlanningPage";
import Planner from "../_planning/Planner";

const title="국민연금 수령 나이 계산기 | 몇이지?";
const description="내 출생연도라면 몇 살부터 받을 수 있을까요? 일반 노령연금 가입기간 10년 이상을 전제로 한 연령 도달 시점입니다. 실제 첫 입금월은 청구와 자격에 따라 달라집니다. 조기 수령은 소득이 있는 업무에 종사하지 않는 등 요건이 있습니다.";
export const metadata={
  title:{absolute:title}, description, alternates:{canonical:"/pension-age"},
  openGraph:{title,description,url:"/pension-age"}, twitter:{title,description,card:"summary"}
};

export default function Page(){
  return <PlanningPage
    category="PENSION"
    title="국민연금 수령 나이 계산기"
    intro="내 출생연도라면 몇 살부터 받을 수 있을까요? 예시 값을 바꾸면 바로 계산돼요."
    calculator={<Planner tool="pension-age" keys={["birth","month"]}/>}
  >
    <Link href="/guides/pension-age" className="block rounded-2xl bg-blue-50 p-4 font-bold text-blue-800 hover:underline">
      <span className="block text-sm text-blue-700">계산 가이드</span>
      국민연금은 몇 살부터 받을까? 출생연도별 수령 시기 →
    </Link>
    <h2 className="text-lg font-bold text-gray-900">계산 기준과 주의사항</h2>
    <p>일반 노령연금 가입기간 10년 이상을 전제로 한 연령 도달 시점입니다. 실제 첫 입금월은 청구와 자격에 따라 달라집니다. 조기 수령은 소득이 있는 업무에 종사하지 않는 등 요건이 있습니다.</p>
    <a style={{color:"#1552aa",textDecoration:"underline"}} href="https://www.nps.or.kr/pnsinfo/ntpsklg/getOHAF0056M0.do">국민연금공단 노령연금 안내</a> · 2026.12.16 기준
    <nav aria-label="관련 계산기" className="grid gap-3 border-t border-gray-200 pt-4 font-bold text-blue-700 sm:grid-cols-2">
      
      <Link href="/pension-compare">국민연금 조기·연기 비교 계산기 →</Link>
      <Link href="/retirement-runway">노후자금 소진 시점 계산기 →</Link>
    </nav>
  </PlanningPage>;
}
