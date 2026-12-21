"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import RelatedCalculators from "../../_components/RelatedCalculators";
import { formatKoreanDate, todayParts } from "../../_lib/dateUtils";
import { entitlement, fiscalGrant, balance } from "../../_lib/leave";

function field(label:string, value:string, set:(v:string)=>void, step="1", hint="") {
  return <label className="block text-sm font-semibold">{label}
    <input type="number" min="0" step={step} value={value} placeholder={hint}
      onChange={e=>set(e.target.value)}
      className="mt-2 block w-full rounded-xl border border-gray-300 bg-white p-3 text-base text-gray-900" />
  </label>;
}

export default function AnnualLeavePage() {
  const today = todayParts();
  const todayValue = `${today.year}-${String(today.month).padStart(2, "0")}-${String(today.day).padStart(2, "0")}`;

  const [hireDate, setHireDate] = useState("");
  const [referenceDate, setReferenceDate] = useState(todayValue);
  useEffect(() => {
    const now = new Date();
    setReferenceDate([now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-"));
  }, []);
  const [attendance80, setAttendance80] = useState(true);

  const result = useMemo(()=>entitlement(hireDate,referenceDate,attendance80),[hireDate,referenceDate,attendance80]);
  const [fiscal,setFiscal] = useState(false);
  const [actual,setActual] = useState("");
  const [used,setUsed] = useState("0");
  const [wage,setWage] = useState("");
  const estimate = fiscal ? fiscalGrant(hireDate,referenceDate,attendance80) : result?.current ?? null;
  const grant = actual === "" ? estimate : Number(actual);
  const left = result && used !== "" && [actual,used].every(x=>/^\d*(\.\d{1,2})?$/.test(x)) ? balance(grant,Number(used),Number(wage)) : null;

  return (
    <main className="min-h-screen bg-[#f7f8fa] px-5 py-10 text-[#191f28]">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm font-semibold text-gray-500 hover:text-gray-900">
          ← 몇이지? 홈
        </Link>

        <header className="mt-7">
          <p className="text-sm font-bold text-blue-600">WORK</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            연차 계산기 · 입사일 기준 발생일수
          </h1>
          <p className="mt-3 text-sm leading-6 text-gray-500">
            입사일과 기준일을 입력하면 근속연수와 해당 시점의 연차를 계산해요. 아래에서 사용한 연차를 빼고 잔여 일수도 확인할 수 있어요.
          </p>
        </header>

        <div className="mt-8 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <label className="block">
              <span className="text-sm font-bold">입사일</span>
              <input
                type="date"
                max="9999-12-31"
                value={hireDate}
                onChange={(e) => {if (e.target.value.length > 10) return; setHireDate(e.target.value); setActual(""); setUsed("0");}}
                className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-3.5 text-base outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
              />
            </label>

            <label className="mt-5 block">
              <span className="text-sm font-bold">계산 기준일</span>
              <input
                type="date"
                max="9999-12-31"
                value={referenceDate}
                onChange={(e) => { if (e.target.value.length <= 10) setReferenceDate(e.target.value); }}
                className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-3.5 text-base outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
              />
            </label>

            <label className="mt-5 flex items-start gap-3 rounded-2xl bg-gray-50 p-4">
              <input
                type="checkbox"
                checked={attendance80}
                onChange={(e) => setAttendance80(e.target.checked)}
                className="mt-1 h-4 w-4"
              />
              <span>
                <span className="block text-sm font-bold">최근 1년 출근율 80% 이상</span>
                <span className="mt-1 block text-xs leading-5 text-gray-500">
                  1년 이상 근무자의 15일 이상 연차 계산에 필요한 조건이에요.
                </span>
              </span>
            </label>
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            {result ? (
              <>
                <div className="rounded-2xl bg-blue-600 p-6 text-white">
                  <p className="text-sm font-bold text-blue-100">현재 근속기간</p>
                  <p className="mt-2 text-3xl font-black">
                    {result.service.years}년 {result.service.months}개월 {result.service.days}일
                  </p>
                </div>

                {result.current !== null ? (
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-gray-200 p-5">
                      <p className="text-xs font-bold text-gray-400">
                        {result.type === "monthly" ? "현재까지 월 개근 발생" : "현재 연차 부여 기준"}
                      </p>
                      <p className="mt-2 text-3xl font-black">{result.current}일</p>
                    </div>
                    <div className="rounded-2xl border border-gray-200 p-5">
                      <p className="text-xs font-bold text-gray-400">{result.secondaryLabel}</p>
                      <p className="mt-2 text-3xl font-black">{result.secondary}일</p>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-800">
                    출근율이 80% 미만이면 1개월 개근 시 1일씩 발생할 수 있어 실제 개근
                    기록이 필요합니다. 이 경우 단순 날짜만으로 정확한 일수는 계산할 수 없어요.
                  </div>
                )}

                <div className="mt-3 rounded-2xl bg-gray-50 p-5">
                  <p className="text-xs font-bold text-gray-400">{result.type === "monthly" && result.current !== null && result.current < 11 ? "다음 월 개근 기준일" : "다음 입사 기념일"}</p>
                  <p className="mt-2 text-lg font-black">{formatKoreanDate(result.nextDate)}</p>
                </div>
              </>
            ) : (
              <div className="rounded-2xl bg-gray-50 p-6 text-sm text-gray-500">
                입사일과 기준일을 입력해주세요.
              </div>
            )}
          </section>
        </div>

        <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <h2 className="text-lg font-bold">계산 기준</h2>
          <div className="mt-3 space-y-2 text-sm leading-6 text-gray-500">
            <p>• 1년 미만 근로자는 1개월 개근 시 1일, 최대 11일이 발생하는 것으로 계산합니다.</p>
            <p>• 1년간 출근율 80% 이상이면 1년 경과 후 15일이 발생합니다.</p>
            <p>• 3년 이상 계속 근로 시 최초 1년을 초과한 근속연수 매 2년마다 1일이 가산되며 최대 25일입니다.</p>
            <p>• 상시근로자 5인 이상, 주 15시간 이상 사업장 기준이며 회사가 회계연도 기준으로 운영하면 실제 부여 방식은 달라질 수 있습니다.</p>
            <p>• 계산 결과는 입사일 기준 법정 발생 구조를 보여주며, 이미 사용한 연차·소멸한 연차는 별도로 반영하지 않습니다.</p>
          </div>
        </section>

        <section className="mt-5 rounded-3xl bg-white p-5 text-sm leading-6 text-gray-700 sm:p-6">
          <h2 className="text-lg font-bold text-gray-950">3년차 연차는 15일일까요, 16일일까요?</h2>
          <p className="mt-3">입사 3년차에 들어가는 날과 만 3년을 채우는 날은 1년 차이가 나요. 2024년 7월 1일 입사 후 계속 근무하고 매년 출근율이 80% 이상인 경우를 볼게요.</p>
          <dl className="mt-3 divide-y divide-slate-200">
            <div className="py-2"><dt className="font-bold">2026년 7월 1일 · 만 2년</dt><dd>3년차가 시작되며 입사일 기준 연차 15일이 발생합니다.</dd></div>
            <div className="py-2"><dt className="font-bold">2027년 7월 1일 · 만 3년</dt><dd>4년차에 들어서면서 가산 휴가 1일을 더해 16일이 됩니다.</dd></div>
          </dl>
          <p className="mt-2">위 연차 일수 계산은 해당 기준일의 발생분만 보여 줍니다. 이미 쓴 휴가는 아래 잔여 연차에서 빼세요.</p>
          <a className="inline-block py-3 font-bold text-blue-800 underline" href="https://www.law.go.kr/법령/근로기준법/제60조">근로기준법 제60조 확인</a>
        </section>
        <nav aria-label="근속기간과 연차 활용" className="mt-4 grid gap-2 text-sm font-bold text-blue-800 sm:grid-cols-3">
          <Link className="rounded-xl bg-blue-50 p-4" href="/days?mode=work">근속연수와 총 경과일 계산 →</Link>
          <Link className="rounded-xl bg-blue-50 p-4" href="/insights/first-year-leave">1년 미만 연차 발생 기준과 입사월별 예시 →</Link>
          <Link className="rounded-xl bg-blue-50 p-4" href="/holiday-tracker/2027">2027년 남은 연차로 휴가 계획하기 →</Link>
        </nav>

        <section data-leave-tools="" className="mt-6 space-y-4 rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">잔여 연차와 예상 연차수당</h2>
          <label className="block text-sm font-semibold">정산 대상
            <select className="mt-2 w-full rounded-xl border bg-white p-3" value={fiscal?"jan":"hire"}
              onChange={e=>{setFiscal(e.target.value==="jan"); setActual(""); setUsed("0");}}>
              <option value="hire">입사일 기준 · 위 발생분</option>
              <option value="jan">회계연도 기준 · 기준 연도 1월 1일 부여분</option>
            </select>
          </label>
          <p className="text-sm leading-6 text-gray-600">{fiscal ?
            "기준일이 속한 해의 1월 1일을 기준으로 합니다. 전년도 중도 입사자는 15일 × 재직 일수 ÷ 전년도 전체 일수로 추정합니다. 첫해 월별 개근분은 별도이며 입사일 기준과 합산하지 마세요. 퇴직 시 입사일 기준보다 불리한지 확인하세요." :
            "위 계산은 발생 일수입니다. 아래에는 해당 발생분에서 사용한 일수만 입력하세요. 이월·소멸이나 미개근이 있으면 조정한 부여 일수를 입력하세요."}</p>
          <p className="font-bold">{!result?"위에서 입사일과 기준일을 확인하세요.":estimate===null?"회사에서 확인한 부여 일수를 입력하세요.":"예상 부여 "+estimate+"일"}</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {field("실제 부여 일수 (선택)",actual,setActual,"0.01","비우면 예상값")}
            {field("사용 연차 (일)",used,setUsed,"0.01")}
            {field("1일 수당 기준액 (원)",wage,setWage,"1","선택")}
          </div>
          <div aria-live="polite" className="rounded-xl bg-blue-50 p-4 font-bold text-blue-950">
            {left ? <>잔여 {left.days}일 · {wage ? "세전 예상 "+left.pay.toLocaleString("ko-KR")+"원":"기준액 입력 시 수당 표시"}</> :
            grant!==null && Number(used)>grant?"사용 일수가 부여 일수를 초과했습니다.":"날짜와 부여·사용 일수를 확인하세요."}
          </div>
          <p className="text-sm leading-6 text-gray-600">잔여분 전부가 지급 대상일 때의 추정액입니다. 취업규칙에 따른 통상임금 또는 평균임금 기준과 연차 사용촉진 여부를 확인하세요. <a className="underline" href="https://1350.moel.go.kr/rtmview.do?id=1000315642">회계연도 안내</a> · <a className="underline" href="https://1350.moel.go.kr/rtmview.do?id=1000319574">미사용 수당 안내</a></p>
        </section>

        <RelatedCalculators currentHref="/annual-leave" />
      </div>
    </main>
  );
}
