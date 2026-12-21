import type { Metadata } from "next";
import type { ReactNode } from "react";
import CalculatorSeoContent from "../../_components/CalculatorSeoContent";

export const metadata: Metadata = {
  title: "연차 계산기 · 입사일 기준 발생일수와 근속연수",
  description: "입사일과 기준일로 근속기간, 연차 발생일수와 다음 기준일을 확인하세요. 1년 미만 월 개근과 1년 이상 연차 기준을 구분하고 사용분을 뺀 잔여 연차와 예상 수당도 계산할 수 있어요.",
  keywords: ["연차 계산기", "연차 발생일수", "입사일 연차", "연차휴가 계산", "근속연수 연차"],
  alternates: { canonical: "/annual-leave" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <CalculatorSeoContent pathname="/annual-leave" />
    </>
  );
}
