import type { Metadata } from "next";
import type { ReactNode } from "react";
import CalculatorSeoContent from "../../_components/CalculatorSeoContent";

export const metadata: Metadata = {
  title: "적립식 복리 계산기 · 매월 투자 원금과 수익 비교",
  description: "초기 투자금과 매월 적립액, 예상 연 수익률을 입력해 기간별 원금과 복리 수익을 비교하세요. 매월 말에 적립하는 경우와 처음에 한 번만 투자하는 경우를 계산할 수 있어요.",
  keywords: [
    "복리 계산기",
    "복리 투자 계산기",
    "적립식 투자",
    "복리 수익률",
    "장기투자 계산기",
  ],
  alternates: { canonical: "/compound" },
  openGraph: {
    title: "적립식 복리 계산기 · 매월 투자 원금과 수익 비교 | 몇이지?",
    description: "초기 투자금과 매월 적립액, 예상 연 수익률을 입력해 기간별 원금과 복리 수익을 비교하세요. 매월 말에 적립하는 경우와 처음에 한 번만 투자하는 경우를 계산할 수 있어요.",
    url: "/compound",
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <CalculatorSeoContent pathname="/compound" />
    </>
  );
}
