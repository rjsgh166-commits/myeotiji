import Link from "next/link";
import PlanningPage from "../_planning/PlanningPage";
import Planner from "../_planning/Planner";

const title="국민연금 조기·연기 비교 계산기 | 몇이지?";
const description="먼저 받을 때와 늦게 받을 때 누적액은 언제 역전될까요? 조기 수령은 연 6% 감액, 전액 연기는 연 7.2% 가산으로 계산합니다. 가입기간 10년 이상에 조기 수령의 소득 요건 등을 충족한다고 가정합니다. 부양가족연금, 세금, 물가와 추가 가입은 제외한 단순 비교입니다.";
export const metadata={
  title:{absolute:title}, description, alternates:{canonical:"/pension-compare"},
  openGraph:{title,description,url:"/pension-compare"}, twitter:{title,description,card:"summary"}
};

export default function Page(){
  return <PlanningPage
    category="PENSION"
    title="국민연금 조기·연기 비교 계산기"
    intro="먼저 받을 때와 늦게 받을 때 누적액은 언제 역전될까요? 예시 값을 바꾸면 바로 계산돼요."
    calculator={<Planner tool="pension-compare" keys={["birth","base","years"]}/>}
  >
    <Link href="/guides/pension-compare" className="block rounded-2xl bg-blue-50 p-4 font-bold text-blue-800 hover:underline">
      <span className="block text-sm text-blue-700">계산 가이드</span>
      국민연금 5년 먼저 받으면 누적액은 언제 같아질까? →
    </Link>
    <h2 className="text-lg font-bold text-gray-900">계산 기준과 주의사항</h2>
    <p>조기 수령은 연 6% 감액, 전액 연기는 연 7.2% 가산으로 계산합니다. 가입기간 10년 이상에 조기 수령의 소득 요건 등을 충족한다고 가정합니다. 부양가족연금, 세금, 물가와 추가 가입은 제외한 단순 비교입니다.</p>
    <a style={{color:"#1552aa",textDecoration:"underline"}} href="https://www.nps.or.kr/pnsinfo/ntpsklg/getOHAF0056M0.do">국민연금공단 노령연금 안내</a> · 2026.12.16 기준
    <nav aria-label="관련 계산기" className="grid gap-3 border-t border-gray-200 pt-4 font-bold text-blue-700 sm:grid-cols-2">
      
      <Link href="/pension-age">국민연금 수령 나이 계산기 →</Link>
      <Link href="/retirement-goal">은퇴 필요자금 계산기 →</Link>
    </nav>
  </PlanningPage>;
}
