import { pensionAge } from "../_planning/model";
import Link from "next/link";
import PlanningPage from "../_planning/PlanningPage";
import Planner from "../_planning/Planner";

const title="국민연금 수령나이 계산기 · 출생연도별 조기·정상 수령 시기 | 몇이지?";
const description="내 출생연도라면 몇 살부터 받을 수 있을까요? 일반 노령연금 가입기간 10년 이상을 전제로 한 연령 도달 시점입니다. 실제 첫 입금월은 청구와 자격에 따라 달라집니다. 조기 수령은 소득이 있는 업무에 종사하지 않는 등 요건이 있습니다.";
export const metadata={
  title:{absolute:title}, description, alternates:{canonical:"/pension-age"},
  openGraph:{title,description,url:"/pension-age"}, twitter:{title,description,card:"summary"}
};

export default function Page(){
  return <PlanningPage
    guideHref="/guides/pension-age"
    guideTitle="국민연금은 몇 살부터 받을까? 출생연도별 수령 시기"
    category="PENSION"
    title="국민연금 수령나이 계산기"
    intro="태어난 해와 달을 입력하면 조기·정상·연기 수령 연령에 도달하는 달을 비교할 수 있어요. 실제 첫 입금일은 청구와 자격에 따라 달라집니다."
    calculator={<Planner tool="pension-age" keys={["birth","month"]}/>}
  >
    <h2 className="text-lg font-bold text-gray-900">출생연도별 국민연금 수령 시기</h2>
    <table className="w-full text-center text-sm">
      <caption className="pb-3 text-left">일반 노령연금 기준 · 나이는 만 나이입니다.</caption>
      <thead className="bg-slate-100"><tr><th scope="col" className="py-3">출생연도</th><th scope="col">조기 최저</th><th scope="col">정상</th></tr></thead>
      <tbody>{[1952,1956,1960,1964,1968,1969].map(y => (
        <tr key={y} className="border-b border-slate-200">
          <th scope="row" className="py-3">{y === 1952 ? "1952년까지" : y === 1969 ? "1969년부터" : (y-3)+"~"+y+"년"}</th>
          <td>{pensionAge(y)-5}세</td><td>{pensionAge(y)}세</td>
        </tr>
      ))}</tbody>
    </table>
    <p>예를 들어 1964년 5월생은 2027년 5월에 만 63세가 됩니다. 1965년 5월생은 기준 연령이 만 64세로 바뀌어 2029년 5월에 도달해요.</p>
    <h2 className="text-lg font-bold text-gray-900">계산 기준과 주의사항</h2>
    <p>일반 노령연금 가입기간 10년 이상을 전제로 한 연령 도달 시점입니다. 실제 첫 입금월은 청구와 자격에 따라 달라집니다. 조기 수령은 소득이 있는 업무에 종사하지 않는 등 요건이 있습니다.</p>
    <a style={{color:"#1552aa",textDecoration:"underline"}} href="https://www.nps.or.kr/pnsinfo/ntpsklg/getOHAF0056M0.do">국민연금공단 노령연금 안내</a> · 2026.12.16 기준
    <nav aria-label="관련 계산기" className="grid gap-3 border-t border-gray-200 pt-4 font-bold text-blue-700 sm:grid-cols-2">
      
      <Link className="block py-3 font-bold text-blue-800" href="/pension-compare">국민연금 조기·연기 비교 계산기 →</Link>
      <Link href="/retirement-runway">노후자금 소진 시점 계산기 →</Link>
    </nav>
  </PlanningPage>;
}
