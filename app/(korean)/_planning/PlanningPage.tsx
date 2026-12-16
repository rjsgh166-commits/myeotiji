import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  category: string;
  title: string;
  intro: string;
  calculator: ReactNode;
  children: ReactNode;
};

export default function PlanningPage({ category, title, intro, calculator, children }: Props) {
  return (
    <main data-planning className="min-h-screen bg-[#f7f8fa] px-4 py-10 text-[#191f28] sm:px-5 [overflow-wrap:anywhere] [word-break:keep-all]">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm font-semibold text-gray-600 hover:text-gray-900">← 몇이지? 홈</Link>
        <header className="mt-7">
          <p className="text-sm font-bold text-blue-600">{category}</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-3 text-base leading-7 text-gray-600">{intro}</p>
        </header>
        {calculator}
        <div className="mt-6 space-y-3 rounded-3xl bg-white p-5 leading-7 text-gray-700 shadow-sm ring-1 ring-gray-200 sm:p-6">
          {children}
        </div>
      </div>
    </main>
  );
}
