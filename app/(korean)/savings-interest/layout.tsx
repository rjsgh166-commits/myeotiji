import type { Metadata } from "next";
import type { ReactNode } from "react";
import CalculatorSeoContent from "../../_components/CalculatorSeoContent";

export const metadata: Metadata = {
  title: "적금 이자 계산기 · 세전·세후 이자와 만기 수령액",
  description:
    "월 납입액, 적금 기간, 연 금리, 세율을 입력해 적금 원금과 세전·세후 이자, 만기 예상 수령액을 계산하세요. 세금이 최종 수령액에 얼마나 영향을 주는지도 확인할 수 있습니다.",
  keywords: ["적금 이자 계산기", "적금 만기 계산", "적금 세후 이자", "월적금 계산기", "예금 적금 이자"],
  alternates: { canonical: "/savings-interest" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <CalculatorSeoContent pathname="/savings-interest" />
    </>
  );
}
