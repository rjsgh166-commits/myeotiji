import Link from "next/link";
import PlanningPage from "../_planning/PlanningPage";
import Birthday from "./Birthday";

const title="환갑·칠순·팔순 계산기 · 양력과 음력 생신 | 몇이지?";
const description="양력 또는 음력 생년월일을 입력해 다음 생신과 환갑·칠순·팔순·구순의 실제 양력 날짜, 요일과 남은 일수를 확인하세요. 평달과 윤달을 구분하고 윤달이 없는 해의 기념 방식을 선택할 수 있습니다.";
export const metadata={
  title:{absolute:title}, description, alternates:{canonical:"/family-birthday"},
  openGraph:{title,description,url:"/family-birthday"}, twitter:{title,description,card:"summary"}
};

export default function Page(){
  return <PlanningPage
    category="FAMILY"
    title="환갑·칠순·팔순 계산기"
    intro="양력이나 음력으로 생년월일을 입력하면 다음 생신과 잔치 날짜를 양력으로 알려드려요."
    calculator={<Birthday/>}
  >
    <Link href="/guides/family-birthday" className="block rounded-2xl bg-blue-50 p-4 font-bold text-blue-800 hover:underline">
      <span className="block text-sm text-blue-700">계산 가이드</span>
      환갑은 만 60세, 칠순은 만 69세에 챙길까? →
    </Link>
    <h2 className="text-lg font-bold text-gray-900">계산 기준과 주의사항</h2>
    <p>선택한 달력의 출생 연도에 환갑은 60년, 칠순은 69년, 팔순은 79년, 구순은 89년을 더해요. 연초에 태어나 양력과 음력 출생 연도가 다르면 기념 연도도 달라질 수 있어요.</p>
    <p>음력 변환은 음력 2050년 11월 18일까지 지원해요. 윤달이 없는 해는 선택한 경우에만 평달을 적용해요. 해당 월에 30일이 없거나 양력 2월 29일이 없으면 다른 날로 옮기지 않아요. 다음 생신은 같은 날짜가 실제로 있는 가장 가까운 해로 표시해요.</p>
    <a style={{color:"#1552aa",textDecoration:"underline"}} href="https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=328507">국립국어원 잔치 나이 안내</a> · 2026.12.16 기준
    <nav aria-label="관련 계산기" className="grid gap-3 border-t border-gray-200 pt-4 font-bold text-blue-700 sm:grid-cols-2">
      <Link href="/lunar">양력과 음력 변환하기 →</Link>
      <Link href="/pension-age">국민연금 수령 나이 계산기 →</Link>
      <Link href="/retirement-runway">노후자금 소진 시점 계산기 →</Link>
    </nav>
  </PlanningPage>;
}
