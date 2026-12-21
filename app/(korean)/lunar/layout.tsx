import type { Metadata } from "next";
import type { ReactNode } from "react";
import CalculatorSeoContentV29 from "../../_components/CalculatorSeoContentV29";

export const metadata: Metadata = {
  title: "음력 양력 변환기 · 음력 생일과 윤달 확인",
  description: "양력 생일을 음력으로 바꾸거나 음력 생일이 양력으로 언제인지 확인하세요. 평달과 윤달을 구분하고 입력 연도부터 5년간의 생일 날짜와 요일을 비교할 수 있어요.",
  keywords: [
    "음력 계산기",
    "양력 음력 변환",
    "음력 양력 변환",
    "음력 생일 계산기",
    "윤달 계산",
    "음력 달력",
  ],
  alternates: { canonical: "/lunar" },
  openGraph: {
    title: "음력 양력 변환기 · 음력 생일과 윤달 확인 | 몇이지?",
    description: "양력 생일을 음력으로 바꾸거나 음력 생일이 양력으로 언제인지 확인하세요. 평달과 윤달을 구분하고 입력 연도부터 5년간의 생일 날짜와 요일을 비교할 수 있어요.",
    url: "/lunar",
  },
  twitter: {
    card: "summary",
    title: "음력 양력 변환기 · 음력 생일과 윤달 확인 | 몇이지?",
    description: "양력 생일을 음력으로 바꾸거나 음력 생일이 양력으로 언제인지 확인하세요. 평달과 윤달을 구분하고 입력 연도부터 5년간의 생일 날짜와 요일을 비교할 수 있어요.",
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <CalculatorSeoContentV29 pathname="/lunar" />
    </>
  );
}
