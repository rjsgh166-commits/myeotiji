import Link from "next/link";
import PlanningPage from "../_planning/PlanningPage";
import Birthday from "./Birthday";

const title="환갑·칠순·팔순 계산기 · 부모님 음력 생신 날짜 | 몇이지?";
const description="양력 또는 음력 생년월일을 입력해 다음 생신과 환갑·칠순·팔순·구순의 실제 양력 날짜, 요일과 남은 일수를 확인하세요. 평달과 윤달을 구분하고 윤달이 없는 해의 기념 방식을 선택할 수 있습니다.";
export const metadata={
  title:{absolute:title}, description, alternates:{canonical:"/family-birthday"},
  openGraph:{title,description,url:"/family-birthday"}, twitter:{title,description,card:"summary"}
};

export default function Page(){
  return <PlanningPage
    guideHref="/guides/family-birthday"
    guideTitle="환갑은 만 60세, 칠순은 만 69세에 챙길까?"
    category="FAMILY"
    title="부모님 생신 계산기 · 환갑·칠순·팔순"
    intro="태어난 해와 생일을 입력하세요. 음력 생신은 평달과 윤달을 구분하면 다음 생신과 잔치 날짜를 양력으로 확인할 수 있어요."
    calculator={<Birthday/>}
  >
    <h2 className="text-lg font-bold text-gray-900">2027년 환갑·칠순·팔순은 몇 년생일까요?</h2>
    <dl className="divide-y divide-slate-200 text-sm leading-6">
      <div className="py-3"><dt className="font-bold">환갑 나이 계산 · 1967년생</dt><dd>태어난 해에 60을 더합니다. 양력 1967년 5월 10일생이라면 2027년 5월 10일이 환갑이에요.</dd></div>
      <div className="py-3"><dt className="font-bold">칠순 나이 계산 · 1958년생</dt><dd>태어난 해를 한 살로 세면 1958년에 69를 더한 2027년이 칠순이에요. 가족이 만 70세 생일에 모인다면 2028년입니다.</dd></div>
      <div className="py-3"><dt className="font-bold">팔순 · 1948년생</dt><dd>세는나이로는 2027년, 만 80세 생일은 2028년입니다. 잔치를 예약하기 전에 가족이 쓰는 나이 기준부터 맞춰 보세요.</dd></div>
    </dl>
    <p>음력 생신은 출생 당시의 음력 연도를 입력하세요. 잔치를 열 양력 연도는 변환한 날짜에서 확인하는 게 정확해요.</p>
    <h2 className="text-lg font-bold text-gray-900">계산 기준과 주의사항</h2>
    <p>선택한 달력의 출생 연도에 환갑은 60년, 칠순은 69년, 팔순은 79년, 구순은 89년을 더해요. 연초에 태어나 양력과 음력 출생 연도가 다르면 기념 연도도 달라질 수 있어요.</p>
    <p>음력 변환은 음력 2050년 11월 18일까지 지원해요. 윤달이 없는 해는 선택한 경우에만 평달을 적용해요. 해당 월에 30일이 없거나 양력 2월 29일이 없으면 다른 날로 옮기지 않아요. 다음 생신은 같은 날짜가 실제로 있는 가장 가까운 해로 표시해요.</p>
    <a style={{color:"#1552aa",textDecoration:"underline"}} href="https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=328507">국립국어원 잔치 나이 안내</a> · 2026.12.16 기준
    <nav aria-label="관련 계산기" className="grid gap-3 border-t border-gray-200 pt-4 font-bold text-blue-700 sm:grid-cols-2">
      <Link className="block py-2 font-bold text-blue-800" href="/lunar">음력 생일을 양력으로 변환하기 →</Link>
      <Link className="block py-2 font-bold text-blue-800" href="/pension-age">국민연금 수령 나이 계산기 →</Link>
      <Link href="/retirement-runway">노후자금 소진 시점 계산기 →</Link>
    </nav>
  </PlanningPage>;
}
