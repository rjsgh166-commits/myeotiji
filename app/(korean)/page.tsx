import { posts } from "./insights/catalog";
import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "../_lib/site";
import Link from "next/link";
import CalculatorSearch from "../_components/CalculatorSearch";
import RecentCalculators from "../_components/RecentCalculators";
import SavedCalculations from "../_components/SavedCalculations";
import {
  CALCULATOR_CATEGORIES,
  CALCULATORS,
} from "../_lib/calculators";

const title = "몇이지? | 연봉·퇴직금·대출이자·날짜 계산기 모음";
const description = "연봉 실수령액과 퇴직금, 대출이자부터 연차와 디데이까지 필요한 계산기를 찾아보세요. 생활 분석에서는 전세와 월세처럼 고민되는 선택지를 내 조건에 맞춰 비교할 수 있습니다.";
export const metadata: Metadata = {
  title: { absolute: title },
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": SITE_URL + "/rss.xml" },
  },
  description,
  openGraph: {
    title, description, type: "website", locale: "ko_KR", siteName: SITE_NAME, url: "/",
    images: [{ url: `${SITE_URL}/opengraph-image.png`, type: "image/png", width: 1200, height: 630 }],
  },
  twitter: {
    title, description, card: "summary",
    images: [{ url: `${SITE_URL}/twitter-image.png`, type: "image/png", width: 1200, height: 630 }],
  },
};

const situations = [
  ["💼", "이직이 이득일까?", "연봉·시간·통근까지 비교", "/job-change"],
  ["💰", "월급 얼마 받지?", "세후 실수령액 바로 확인", "/salary"],
  ["🏠", "대출 뭐가 낫지?", "월 부담과 총이자 비교", "/loan"],
  ["🍯", "연차 언제 쓰지?", "남은 연차를 가장 잘 배분", "/holiday-tracker"],
  ["🛒", "진짜 몇 % 할인?", "중복 할인·쿠폰까지", "/discount"],
] as const;

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f8fa] text-[#191f28]">
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            몇이지?
          </Link>

          <Link
            href="/insights"
            className="ml-auto mr-1 inline-flex min-h-11 items-center rounded-xl bg-blue-50 px-2 text-sm font-bold text-blue-700 hover:bg-blue-100 sm:mr-5 sm:px-4"
          >
            생활 분석
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 sm:flex">
            <a href="#situations" className="hover:text-slate-950">상황별</a>
            <a href="#my-calculations" className="hover:text-slate-950">내 계산함</a>
            <a href="#all-calculators" className="hover:text-slate-950">전체 계산기</a>
            <Link href="/about" className="hover:text-slate-950">계산정보</Link>
          </nav>

          <div className="flex items-center gap-1 sm:hidden">
            <a
              href="#calculator-search"
              className="inline-flex min-h-11 items-center rounded-lg px-2 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              aria-label="계산기 검색으로 이동"
            >
              검색
            </a>
            <a
              href="#my-calculations"
              className="inline-flex min-h-11 items-center rounded-lg px-2 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              aria-label="내 계산함으로 이동"
            >
              계산함
            </a>
          </div>
        </div>
      </header>

      <section className="px-5 pb-10 pt-6 sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="break-keep text-3xl font-bold tracking-tight sm:text-6xl">
            일상에서 궁금한 숫자,
            <br />
            <span className="text-blue-600">몇이지?</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl break-keep text-base leading-7 text-slate-700 sm:text-lg">
            전세와 월세, 어느 쪽이 더 저렴할까요?
            <br />
            생활 분석에서 내 조건으로 비교해 보세요.
          </p>
          <div className="mx-auto mt-4 flex max-w-xs flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
          <Link
            href="/insights"
            className="inline-flex min-h-13 items-center justify-center gap-3 rounded-2xl bg-blue-700 px-8 py-3 text-lg font-bold text-white shadow-sm transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            생활 분석 보기 <span aria-hidden="true">→</span>
          </Link>

          <section data-widget-link="" aria-label="블로그 도구">
            <Link href="/widgets" className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl bg-teal-700 px-5 py-3 text-base font-bold text-white shadow-sm transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 sm:text-lg">
              <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" /></svg>
              블로그에 계산기 추가
              <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold text-teal-800">무료</span>
            </Link>
          </section>
          </div>

          <div data-home-search>
          <p className="mt-5 text-xs font-semibold text-slate-500">원하는 계산기가 따로 있다면 아래에서 바로 검색하세요.</p>
          <div id="calculator-search" className="scroll-mt-24">
            <CalculatorSearch items={CALCULATORS} />
          </div>
          </div>

          <div data-home-thresholds className="mx-auto mt-7 grid max-w-3xl gap-2 text-left sm:grid-cols-3">
            {[
              ["💼", "이직하려면", "연봉 몇 이상?", "/job-change", "violet"],
              ["🏦", "대출 갈아타려면", "금리 몇 % 이하?", "/loan?view=compare", "blue"],
              ["🍯", "9일 쉬려면", "연차 몇 일?", "/holiday-tracker?mode=target&days=9", "amber"],
            ].map(([icon, prefix, question, href, tone]) => (
              <Link
                key={href}
                href={href}
                data-ga-event="threshold_entry"
                data-ga-destination={href}
                className={`group rounded-2xl border bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-sm ${
                  tone === "violet" ? "border-violet-100 hover:border-violet-300" : tone === "amber" ? "border-amber-100 hover:border-amber-300" : "border-blue-100 hover:border-blue-300"
                }`}
              >
                <span className="text-lg" aria-hidden="true">{icon}</span>
                <p className="mt-2 text-xs font-semibold text-slate-500">{prefix}</p>
                <p className="mt-0.5 text-base font-bold text-slate-900">{question}</p>
              </Link>
            ))}
          </div>



          <p className="mt-4 text-xs font-semibold text-slate-500">빠르게 숫자만 확인</p>
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            {[
              ["퇴직금", "/retirement"],
              ["D-Day", "/days"],
              ["연차 개수", "/annual-leave"],
              ["할인율", "/discount"],
              ["단위변환", "/unit-converter"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="inline-flex min-h-11 items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="situations" className="scroll-mt-24 px-5 pb-12 sm:pb-14">
        <div className="mx-auto max-w-6xl">
          <div className="mb-5">
            <h2 className="text-2xl font-bold">지금 뭐가 궁금하세요?</h2>
            <p className="mt-2 text-sm text-slate-500">계산기 이름 대신 지금 상황에서 시작해도 돼요.</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {situations.map(([icon, title, description, href]) => (
              <Link
                key={title}
                href={href}
                data-ga-event="situation_start"
                data-ga-situation={title}
                data-ga-destination={href}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-sm"
              >
                <div className="text-2xl" aria-hidden="true">{icon}</div>
                <p className="mt-3 font-bold text-slate-900">{title}</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
                <p className="mt-4 text-xs font-semibold text-blue-600">바로 계산 →</p>
              </Link>
            ))}
          </div>

          <div className="mt-4 text-right">
            <Link href="/situations" className="text-sm font-semibold text-slate-500 hover:text-slate-900">
              상황별 계산 순서 전체 보기 →
            </Link>
          </div>
        </div>
      </section>

      <SavedCalculations />

      <RecentCalculators />

      <section className="px-5 pb-12 sm:pb-14">
        <div className="mx-auto max-w-6xl border-y border-blue-100 bg-blue-50/70 px-5 py-5 sm:flex sm:items-center sm:justify-between sm:gap-5">
          <div>
            <p className="text-sm font-bold text-blue-700">2027 미리보기</p>
            <p className="mt-1 text-sm text-slate-600">최저임금·중위소득·황금연휴처럼 확정된 정보부터 반영하고 있어요.</p>
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-sm font-semibold sm:mt-0">
            <Link href="/hourly-monthly" className="text-blue-700 hover:text-blue-900">최저임금 →</Link>
            <Link href="/median-income" className="text-blue-700 hover:text-blue-900">중위소득 →</Link>
            <Link href="/holiday-tracker/2027" className="text-blue-700 hover:text-blue-900">황금연휴 →</Link>
          </div>
        </div>
      </section>

      <section data-home-reading="" className="mx-auto max-w-6xl px-5 pb-12 sm:pb-14">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-black sm:text-2xl">최신 생활 분석</h2>
          <Link href="/insights" className="py-3 text-sm font-bold text-blue-700">전체 보기 →</Link>
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {posts.slice(0, 3).map(post => (
            <Link key={post.slug} href={"/insights/" + post.slug}
              className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-400">
              <span className="text-xs font-bold text-blue-700">{post.category}</span>
              <span className="mt-2 block break-keep font-bold leading-7">{post.title}</span>
            </Link>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-sm font-semibold text-slate-700">
          {[
            ["/holiday-tracker/2027/seollal", "2027 설 연휴"],
            ["/holiday-tracker/2027/pto-1", "연차 하루로 쉬는 날"],
            ["/guides/lunar-birthday", "음력 생일 찾기"],
            ["/guides/stacked-discount", "중복 할인 계산법"],
            ["/guides/stock-average", "주식 평단 계산법"],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="rounded-full bg-white px-4 py-3 hover:text-blue-700">{label}</Link>
          ))}
        </div>
      </section>

      <section id="all-calculators" className="scroll-mt-24 px-5 pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6">
            <h2 className="text-2xl font-bold">전체 계산기</h2>
            <p className="mt-2 text-sm text-slate-500">필요한 분야를 골라 찾아보세요.</p>
          </div>

          <div className="space-y-8">
            {CALCULATOR_CATEGORIES.map((category) => {
              const items = CALCULATORS.filter((item) => item.category === category.id);
              return (
                <section key={category.id}>
                  <div className="mb-3 flex items-center gap-2">
                    <span aria-hidden="true">{category.icon}</span>
                    <h3 className="font-bold text-slate-900">{category.title}</h3>
                    <span className="text-xs text-slate-500">{category.description}</span>
                  </div>
                  <div className="grid gap-x-6 gap-y-1 border-t border-slate-200 pt-2 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center justify-between gap-4 border-b border-slate-100 py-3 text-sm hover:text-blue-600"
                      >
                        <span className="font-medium">{item.title}</span>
                        <span className="text-xs text-slate-500">→</span>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
