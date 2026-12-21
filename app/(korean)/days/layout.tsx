import type { Metadata } from "next";
import type { ReactNode } from "react";
import CalculatorSeoContent from "../../_components/CalculatorSeoContent";

export const metadata: Metadata = {
  title: "날짜 계산기 · 디데이, 근속기간, 태어난 지 1만 일",
  description: "생년월일로 태어난 지 10,000일이 되는 날짜를 확인하세요. 입사일 기준 근속연수와 총 근무 경과일, 커플 기념일, 시험·전역 디데이와 요일도 계산할 수 있어요.",
  keywords: [
    "며칠 계산기",
    "몇일 계산기",
    "날짜 계산기",
    "D-Day 계산기",
    "디데이 계산기",
    "태어난지 며칠",
    "만난지 며칠",
    "커플 날짜 계산기",
    "입사일 계산기",
    "근속기간 계산기",
    "전역일 계산기",
    "시험 디데이",
    "요일 계산기",
    "무슨 요일",
    "날짜 요일 계산",
    "특정 날짜 요일",
  ],
  alternates: {
    canonical: "/days",
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "/days",
    title: "날짜 계산기 · 디데이, 근속기간, 태어난 지 1만 일 | 몇이지?",
    description: "생년월일로 태어난 지 10,000일이 되는 날짜를 확인하세요. 입사일 기준 근속연수와 총 근무 경과일, 커플 기념일, 시험·전역 디데이와 요일도 계산할 수 있어요.",
  },
  twitter: {
    card: "summary",
    title: "날짜 계산기 · 디데이, 근속기간, 태어난 지 1만 일 | 몇이지?",
    description: "생년월일로 태어난 지 10,000일이 되는 날짜를 확인하세요. 입사일 기준 근속연수와 총 근무 경과일, 커플 기념일, 시험·전역 디데이와 요일도 계산할 수 있어요.",
  },
};

export default function DaysLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <CalculatorSeoContent pathname="/days" />
    </>
  );
}
