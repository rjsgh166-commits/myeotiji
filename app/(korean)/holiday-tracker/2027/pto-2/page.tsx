import type { Metadata } from "next";
import HolidayGuidePage from "../_components/HolidayGuidePage";
import { GUIDES } from "../_lib/guides";

export const metadata: Metadata = {
  title: '2027년 연차 이틀 추천 | 추석·설날·5월·10월 휴가 비교',
  description: '2027년에 연차 이틀을 쓸 때 추석 앞뒤로 나눠 쓰는 일정과 설날 전에 연속으로 쓰는 일정을 비교하세요. 5월과 10월에 쓸 수 있는 날짜와 휴가 기간도 확인할 수 있어요.',
  keywords: [
    '2027 연차 2일',
    '연차 2일 황금연휴',
    '2027 황금연휴',
    '연차 2일 9일',
  ],
  alternates: { canonical: "/holiday-tracker/2027/pto-2" },
  openGraph: {
    type: "article",
    url: "/holiday-tracker/2027/pto-2",
    title: '2027년 연차 이틀 추천 | 추석·설날·5월·10월 휴가 비교',
    description: '2027년에 연차 이틀을 쓸 때 추석 앞뒤로 나눠 쓰는 일정과 설날 전에 연속으로 쓰는 일정을 비교하세요. 5월과 10월에 쓸 수 있는 날짜와 휴가 기간도 확인할 수 있어요.',
  },
};

export default function Page() {
  return <HolidayGuidePage guide={GUIDES['pto-2']} />;
}
