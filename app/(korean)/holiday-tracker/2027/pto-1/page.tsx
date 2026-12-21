import type { Metadata } from "next";
import HolidayGuidePage from "../_components/HolidayGuidePage";
import { GUIDES } from "../_lib/guides";

export const metadata: Metadata = {
  title: '2027년 연차 하루 추천 | 설날·5월·추석 신청일 비교',
  description: '2027년 연차 하루를 언제 쓰면 좋을까요? 설날 전 금요일, 어린이날 전 화요일, 추석 앞뒤 월요일과 금요일의 연차 신청일과 이어지는 휴식 기간을 비교합니다.',
  keywords: [
    '2027 연차 1일',
    '연차 하루 황금연휴',
    '2027 연차 추천',
    '연차 1일 6일',
  ],
  alternates: { canonical: "/holiday-tracker/2027/pto-1" },
  openGraph: {
    type: "article",
    url: "/holiday-tracker/2027/pto-1",
    title: '2027년 연차 하루 추천 | 설날·5월·추석 신청일 비교',
    description: '2027년 연차 하루를 언제 쓰면 좋을까요? 설날 전 금요일, 어린이날 전 화요일, 추석 앞뒤 월요일과 금요일의 연차 신청일과 이어지는 휴식 기간을 비교합니다.',
  },
};

export default function Page() {
  return <HolidayGuidePage guide={GUIDES['pto-1']} />;
}
