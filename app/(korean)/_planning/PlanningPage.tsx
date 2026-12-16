import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  guideHref: string;
  guideTitle: string;
  category: string;
  title: string;
  intro: string;
  calculator: ReactNode;
  children: ReactNode;
};

export default function PlanningPage({ guideHref, guideTitle, category, title, intro, calculator, children }: Props) {
  return (
    <main data-planning className="min-h-screen bg-[#f7f8fa] px-4 py-10 text-[#191f28] sm:px-5 [overflow-wrap:anywhere] [word-break:keep-all]">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm font-semibold text-gray-600 hover:text-gray-900">← 몇이지? 홈</Link>
        <header className="mt-7">
          <p className="text-sm font-bold text-blue-600">{category}</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-3 text-base leading-7 text-gray-600">{intro}</p>
          <Link href={guideHref} data-guide-button="top"
            className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-blue-700 px-4 py-3 text-base font-bold text-white shadow-sm hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 sm:w-fit">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className="shrink-0">
              <path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>
            </svg>
            계산 가이드 보기 <span aria-hidden="true">→</span>
          </Link>
        </header>
        {calculator}
        <Link href={guideHref} data-guide-button="bottom"
          className="mt-6 flex flex-col gap-4 rounded-3xl bg-slate-900 p-5 text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <span className="text-lg font-bold leading-7">{guideTitle}</span>
          <span className="flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 font-bold text-blue-800">
            가이드 읽기 <span aria-hidden="true">→</span>
          </span>
        </Link>
        <div className="mt-6 space-y-3 rounded-3xl bg-white p-5 leading-7 text-gray-700 shadow-sm ring-1 ring-gray-200 sm:p-6">
          {children}
        </div>
      </div>
    </main>
  );
}
