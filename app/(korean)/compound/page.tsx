"use client";

import ResultShare from "../../_components/ResultShare";

import { useMemo, useState } from "react";
import Link from "next/link";
import MoneyInput from "../../_components/MoneyInput";
import RelatedCalculators from "../../_components/RelatedCalculators";

const won = (value: number) =>
  Math.round(Number.isFinite(value) ? value : 0).toLocaleString("ko-KR");

export default function CompoundPage() {
  const [initial, setInitial] = useState("10000000");
  const [monthly, setMonthly] = useState("500000");
  const [rate, setRate] = useState("7");
  const [years, setYears] = useState("20");

  const result = useMemo(() => {
    const start = Number(initial);
    const payment = Number(monthly);
    const annual = Number(rate) / 100;
    const y = Number(years);

    if (!rate.trim() || ![start, payment, annual].every(Number.isFinite) || start < 0 || payment < 0 || annual < 0 || !Number.isInteger(y) || y < 1 || y > 100) return null;

    const totalMonths = Math.round(y * 12);
    const monthlyRate =
      annual === 0 ? 0 : Math.pow(1 + annual, 1 / 12) - 1;

    let balance = start;
    const checkpoints: { year: number; balance: number; principal: number }[] = [];

    for (let month = 1; month <= totalMonths; month += 1) {
      balance *= 1 + monthlyRate;
      balance += payment;
      if (!Number.isFinite(balance)) return null;

      if (month % 12 === 0) {
        const year = month / 12;

        if (year === 1 || year === Math.round(y) || year % 5 === 0) {
          checkpoints.push({ year, balance, principal: start + payment * month });
        }
      }
    }

    const contributed = start + payment * totalMonths;
    const profit = balance - contributed;

    return {
      balance,
      contributed,
      profit,
      multiple: contributed > 0 ? balance / contributed : 0,
      checkpoints,
    };
  }, [initial, monthly, rate, years]);

  return (
    <main className="min-h-screen bg-[#f7f8fa] px-5 py-10 text-[#191f28]">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm font-semibold text-gray-500 hover:text-gray-900">
          ← 몇이지? 홈
        </Link>

        <header className="mt-7">
          <p className="text-sm font-bold text-blue-600">INVESTMENT</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            적립식 복리 계산기 · 거치식과 비교
          </h1>
          <p className="mt-3 text-sm leading-6 text-gray-500">
            매달 적립만 한다면 초기 투자금을 0원으로, 목돈을 한 번만 넣는다면 매월 투자금을 0원으로 설정하세요. 두 금액을 함께 입력해도 돼요.
          </p>
        </header>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1.05fr]">
          <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <MoneyInput
              label="초기 투자금"
              value={initial}
              onChange={setInitial}
              placeholder="10,000,000"
            />

            <div className="mt-5">
              <MoneyInput
                label="매월 추가 투자금"
                value={monthly}
                onChange={setMonthly}
                placeholder="500,000"
              />
            </div>

            <label className="mt-5 block">
              <span className="text-sm font-bold text-gray-800">예상 연 수익률</span>
              <div className="relative mt-2">
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={rate}
                  onChange={(event) => setRate(event.target.value)}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3.5 pr-12 text-base font-semibold outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">%</span>
              </div>
            </label>

            <label className="mt-5 block">
              <span className="text-sm font-bold text-gray-800">투자기간</span>
              <div className="relative mt-2">
                <input
                  type="number"
                  min="1"
                  max="100"
                  step="1"
                  value={years}
                  onChange={(event) => setYears(event.target.value)}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3.5 pr-12 text-base font-semibold outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">년</span>
              </div>
            </label>
          </section>

          <section id="compound-summary" tabIndex={-1} aria-label="복리 계산 결과" className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            {result ? (
              <>
                <div className="rounded-2xl bg-blue-600 p-6 text-white">
                  <p className="text-sm font-bold text-blue-100">예상 최종 자산</p>
                  <p className="mt-2 break-words text-3xl font-black">
                    {won(result.balance)}원
                  </p>
                  <p className="mt-3 text-sm text-blue-100">
                    납입원금 대비 약 {result.multiple.toFixed(2)}배
                  </p>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-xs font-bold text-gray-400">총 납입원금</p>
                    <p className="mt-2 text-xl font-black">{won(result.contributed)}원</p>
                  </div>
                  <div className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-xs font-bold text-gray-400">예상 투자수익</p>
                    <p className="mt-2 text-xl font-black">{won(result.profit)}원</p>
                  </div>
                </div>
              </>
            ) : (
              <div className="rounded-2xl bg-gray-50 p-6 text-sm text-gray-500">
                투자기간은 1~100년 사이의 정수로 입력하고 금액과 연 수익률을 확인하세요.
              </div>
            )}

            <p className="mt-5 text-xs leading-5 text-gray-600">
              연 수익률이 매년 동일하게 유지된다고 가정하고 월 단위로 복리 계산하며,
              매월 투자금은 월말에 납입하는 것으로 계산합니다. 세금·수수료는 제외합니다.
            </p>
          </section>
        </div>

        {result && result.checkpoints.length > 0 && (
          <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <h2 className="text-lg font-bold">기간별 투자 원금과 복리 수익</h2>
            <div className="mt-4 divide-y divide-gray-100">
              {result.checkpoints.map((item) => (
                <div
                  key={item.year}
                  className="grid gap-1 py-4 [overflow-wrap:anywhere] sm:grid-cols-[5rem_1fr_1fr_1fr] sm:gap-3"
                >
                  <span className="text-sm font-semibold text-gray-500">
                    {item.year}년 후
                  </span>
                  <span className="text-sm">원금 {won(item.principal)}원</span>
                  <span className="text-sm text-blue-800">수익 {won(item.balance-item.principal)}원</span>
                  <span className="text-sm font-black">합계 {won(item.balance)}원</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {result && Number.isFinite(result.balance) && (
          <ResultShare path="/compound" title="복리 계산 결과" lines={[
            { label: "예상 자산", value: won(result.balance) + "원" },
            { label: "납입 원금", value: won(result.contributed) + "원" },
            { label: "예상 수익", value: won(result.profit) + "원" },
          ]} />
        )}

        <section className="mt-6 rounded-3xl bg-white p-5 text-sm leading-6 sm:p-6">
          <h2 className="text-lg font-bold">매달 50만 원씩 20년을 모으면 얼마일까요?</h2>
          <p className="mt-2">목돈 없이 매월 말에 50만 원씩 240번 넣으면 원금은 1억 2,000만 원이에요. 연 5%의 수익률이 일정하다고 가정하면 세금과 수수료를 빼기 전 예상 자산은 약 2억 290만 원입니다.</p>
          <h3 className="mt-4 font-bold">월복리 계산기마다 결과가 다른 이유</h3>
          <p className="mt-1">여기서는 12개월 동안 복리로 정확히 5%가 되도록 월 수익률을 약 0.4074%로 환산합니다. 연 5%를 단순히 12로 나누거나 월초에 납입하면 결과가 달라져요.</p>
          <button type="button" className="mt-3 rounded-xl bg-blue-700 px-4 py-3 font-bold text-white" onClick={() => {
            setInitial("0"); setMonthly("500000"); setRate("5"); setYears("20");
            requestAnimationFrame(() => document.getElementById("compound-summary")?.focus());
          }}>입력값을 월 50만 원 · 연 5% · 20년으로 변경 ↑</button>
        </section>

        <Link href="/goal-savings" className="mt-5 block rounded-2xl bg-blue-50 p-5 font-bold text-blue-800">목표 금액을 모으려면 매달 얼마가 필요할까요? →</Link>
        <RelatedCalculators currentHref="/compound" />
      </div>
    </main>
  );
}
