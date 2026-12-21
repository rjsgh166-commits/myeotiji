import type { Metadata } from "next";
import HolidayGuidePage from "../_components/HolidayGuidePage";
import { GUIDES } from "../_lib/guides";

export const metadata: Metadata = {
  title: '2027년 설날 연휴 날짜와 2월 대체공휴일 | 연차 앞뒤 비교',
  description: '2027년 설날은 2월 7일입니다. 2월 6일부터 9일 대체공휴일까지의 기본 일정과 금요일이나 수요일에 연차를 쓸 때 달라지는 귀성·귀경 일정, 복귀일을 비교해 보세요.',
  keywords: [
    '2027 설날',
    '2027 설날 연휴',
    '설날 대체공휴일',
    '설 연차 추천',
  ],
  alternates: { canonical: "/holiday-tracker/2027/seollal" },
  openGraph: {
    type: "article",
    url: "/holiday-tracker/2027/seollal",
    title: '2027년 설날 연휴 날짜와 2월 대체공휴일 | 연차 앞뒤 비교',
    description: '2027년 설날은 2월 7일입니다. 2월 6일부터 9일 대체공휴일까지의 기본 일정과 금요일이나 수요일에 연차를 쓸 때 달라지는 귀성·귀경 일정, 복귀일을 비교해 보세요.',
  },
};

export default function Page() {
  return <HolidayGuidePage guide={GUIDES['seollal']} />;
}
