"use client";

import MobileCalculatorNav from "../../_components/MobileCalculatorNav";

import { useMemo, useState } from "react";
import Link from "next/link";
import MoneyInput from "../../_components/MoneyInput";
import RelatedCalculators from "../../_components/RelatedCalculators";

import {quote, settlement, type Mode} from "../../_lib/fees";

function field(label:string, value:string, set:(v:string)=>void, step="1", hint="") {
  return <label className="block text-sm font-semibold">{label}
    <input type="number" min="0" step={step} value={value} placeholder={hint}
      onChange={e=>set(e.target.value)}
      className="mt-2 block w-full rounded-xl border border-gray-300 bg-white p-3 text-base text-gray-900" />
  </label>;
}



const won = (value: number) =>
  Math.round(Number.isFinite(value) ? value : 0).toLocaleString("ko-KR");

export default function FeePage() {
  const [mode, setMode] = useState<Mode>("deduct");
  const [amount, setAmount] = useState("100000");
  const [rate, setRate] = useState("3.3");
  const [fixedFee, setFixedFee] = useState("0");

  const result = useMemo(()=>quote(mode,amount,rate,fixedFee),[mode,amount,rate,fixedFee]);
  const [count,setCount] = useState("1");
  const [cost,setCost] = useState("0");
  const [other,setOther] = useState("2.9");
  const [flat,setFlat] = useState("300");
  const price = Math.round(result?.total ?? 0);
  const a = result && settlement(price,count,cost,rate,fixedFee);
  const b = result && settlement(price,count,cost,other,flat);

  return (
    <main className="min-h-screen bg-[#f7f8fa] px-5 py-10 text-[#191f28]">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm font-semibold text-gray-500 hover:text-gray-900">← 몇이지? 홈</Link>

        <header className="mt-7">
          <p className="text-sm font-bold text-blue-600">LIFE</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">수수료 계산기</h1>
          <p className="mt-3 text-sm leading-6 text-gray-500">
            판매, 결제, 플랫폼 등 다양한 수수료를 빠르게 계산해요.
          </p>
        </header>

        <MobileCalculatorNav korean inputs={{ id: "fee-inputs", label: "조건 입력" }} results={{ id: "fee-results", label: "결과 보기" }} />
        <div className="mt-8 grid gap-2 sm:grid-cols-3">
          {[
            ["deduct", "수수료 차감"],
            ["add", "수수료 추가"],
            ["grossUp", "목표 실수령 역산"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id as Mode)}
              className={`rounded-2xl px-3 py-3 text-sm font-bold ${
                mode === id ? "bg-blue-600 text-white" : "bg-white text-gray-600 ring-1 ring-gray-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.05fr]">
          <section id="fee-inputs" data-mobile-target tabIndex={-1} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <MoneyInput
              label={mode === "grossUp" ? "받고 싶은 실수령액" : "기준 금액"}
              value={amount}
              onChange={setAmount}
            />

            <label className="mt-5 block">
              <span className="text-sm font-bold">수수료율</span>
              <div className="relative mt-2">
                <input
                  type="number"
                  min="0"
                  max="99.99"
                  step="0.01"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3.5 pr-12 text-base font-semibold outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">%</span>
              </div>
            </label>

            <div className="mt-5">
              <MoneyInput label="건당 고정 수수료" value={fixedFee} onChange={setFixedFee} />
            </div>
          </section>

          <section id="fee-results" data-mobile-target tabIndex={-1} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            {result ? (
              <>
                <div className="rounded-2xl bg-blue-600 p-6 text-white">
                  <p className="text-sm font-bold text-blue-100">
                    {mode === "deduct" ? "수수료 차감 후 실수령액" : mode === "add" ? "수수료 포함 총 결제액" : "필요한 판매·청구 금액"}
                  </p>
                  <p className="mt-2 text-3xl font-black">
                    {won(mode === "deduct" ? result.net : result.total)}원
                  </p>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-xs font-bold text-gray-400">수수료</p>
                    <p className="mt-2 text-xl font-black">{won(result.fee)}원</p>
                  </div>
                  <div className="rounded-2xl border border-gray-200 p-5">
                    <p className="text-xs font-bold text-gray-400">실수령액</p>
                    <p className="mt-2 text-xl font-black">{won(result.net)}원</p>
                  </div>
                </div>
              </>
            ) : (
              <div className="rounded-2xl bg-gray-50 p-6 text-sm text-gray-500">입력값을 확인해주세요.</div>
            )}

            <p className="mt-5 text-xs leading-5 text-gray-400">
              실제 플랫폼은 부가세, 결제수단, 정산방식 등에 따라 수수료 산정 기준이 다를 수 있습니다.
            </p>
          </section>
        </div>

        <section data-fee-tools="" className="mt-6 space-y-4 rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">주문 수에 따른 정산액과 마진 비교</h2>
          <p className="text-sm leading-6 text-gray-600">위에서 구한 고객 결제액{result && " "+won(price)+"원"}을 판매가로 고정하고 두 조건 모두 판매자 부담으로 다시 계산합니다. A는 위 수수료 조건입니다.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {field("주문 건수",count,setCount)}
            {field("건당 원가·배송비 (원)",cost,setCost)}
            {field("B 수수료율 (%)",other,setOther,"any")}
            {field("B 건당 고정 수수료 (원)",flat,setFlat)}
          </div>
          <div aria-live="polite">
            {a && b ? <>
              <div className="grid gap-3 sm:grid-cols-2">
                {[a,b].map((q,i)=><div key={i} className="break-words rounded-xl bg-gray-50 p-4 leading-7">
                  <h3 className="font-bold">{i?"B":"A"} · {i?other:rate}% + {won(Number(i?flat:fixedFee))}원</h3>
                  <p>총 수수료 {won(q.fees)}원</p><p>정산액 {won(q.net)}원</p>
                  <p className={q.profit<0?"font-bold text-red-700":"font-bold text-blue-800"}>마진 {won(q.profit)}원 ({q.margin})</p>
                </div>)}
              </div>
              <p className="mt-4 font-bold">{a.profit===b.profit?"두 조건의 마진이 같습니다.":(a.profit>b.profit?"A":"B")+"의 마진이 "+won(Math.abs(a.profit-b.profit))+"원 더 큽니다."}</p>
            </> : "주문은 1건 이상 정수, 수수료율은 0% 이상 100% 미만, 금액은 0 이상으로 입력하세요."}
          </div>
          <p className="text-sm text-gray-600">마진은 총 정산액에서 전체 원가·배송비를 뺀 금액이며 마진율은 총매출 기준입니다. 합산 후 원 단위 반올림하며 세금과 반품은 제외합니다.</p>
        </section>
        <RelatedCalculators currentHref="/fee" />
      </div>
    </main>
  );
}
