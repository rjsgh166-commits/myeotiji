import Link from "next/link";
import PlanningPage from "../_planning/PlanningPage";
import Planner from "../_planning/Planner";

const title="예금 월 이자 계산기 | 몇이지?";
const description="목돈을 맡기면 세금 떼고 매달 얼마일까요? 연 이자를 12로 나눈 월평균입니다. 만기 지급 상품은 매달 입금되지 않아요. 세후 금액은 일반과세 15.4%를 가정한 근사치로 실제 일수, 원 단위 처리와 종합과세에 따라 달라집니다.";
export const metadata={
  title:{absolute:title}, description, alternates:{canonical:"/deposit-monthly"},
  openGraph:{title,description,url:"/deposit-monthly"}, twitter:{title,description,card:"summary"}
};

export default function Page(){
  return <PlanningPage
    category="DEPOSIT"
    title="예금 월 이자 계산기"
    intro="목돈을 맡기면 세금 떼고 매달 얼마일까요? 예시 값을 바꾸면 바로 계산돼요."
    calculator={<Planner tool="deposit-monthly" keys={["principal","interest","tax","target"]}/>}
  >
    <Link href="/guides/deposit-monthly" className="block rounded-2xl bg-blue-50 p-4 font-bold text-blue-800 hover:underline">
      <span className="block text-sm text-blue-700">계산 가이드</span>
      예금 1억원을 넣으면 세후 월 이자는 얼마일까? →
    </Link>
    <h2 className="text-lg font-bold text-gray-900">계산 기준과 주의사항</h2>
    <p>연 이자를 12로 나눈 월평균입니다. 만기 지급 상품은 매달 입금되지 않아요. 세후 금액은 일반과세 15.4%를 가정한 근사치로 실제 일수, 원 단위 처리와 종합과세에 따라 달라집니다.</p>
    <a style={{color:"#1552aa",textDecoration:"underline"}} href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7703">국세청 이자소득 원천징수세율</a> · 2026.12.16 기준
    <nav aria-label="관련 계산기" className="grid gap-3 border-t border-gray-200 pt-4 font-bold text-blue-700 sm:grid-cols-2">
      
      <Link href="/retirement-goal">은퇴 필요자금 계산기 →</Link>
      <Link href="/retirement-runway">노후자금 소진 시점 계산기 →</Link>
    </nav>
  </PlanningPage>;
}
