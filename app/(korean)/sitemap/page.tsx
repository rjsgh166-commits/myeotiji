import Link from "next/link";
import { CALCULATORS, CALCULATOR_CATEGORIES } from "../../_lib/calculators";
import { posts } from "../insights/catalog";

export const metadata = {
  title: "전체 서비스 보기 | 계산기와 생활 분석",
  description: "몇이지의 직장·급여, 금융·투자, 부동산·복지, 날짜·가족, 생활·건강 계산기와 계산 가이드, 2027년 연휴 계획, 생활 분석 글을 한곳에서 찾아보세요.",
  alternates: { canonical: "/sitemap" },
};

type Group = { title: string; links: [string, string][] };

const groups: Group[] = [
  ...CALCULATOR_CATEGORIES.map(({ id, title }): Group => ({
    title,
    links: CALCULATORS.filter(item => item.category === id).map(item => [item.href, item.title]),
  })),
  {
    title: "2027년 연휴 계획",
    links: [
      ["/holiday-tracker/2027", "2027년 황금연휴"],
      ["/holiday-tracker/2027/seollal", "설 연휴"],
      ["/holiday-tracker/2027/may", "5월 연휴"],
      ["/holiday-tracker/2027/chuseok", "추석 연휴"],
      ["/holiday-tracker/2027/october", "10월 연휴"],
      ["/holiday-tracker/2027/pto-1", "연차 1일 활용"],
      ["/holiday-tracker/2027/pto-2", "연차 2일 활용"],
    ],
  },
  {
    title: "계산 가이드",
    links: [
      ["/guides", "계산 가이드 전체 보기"],
      ["/guides/2027-holidays", "2027년 공휴일 달력"],
      ["/guides/age", "만 나이 계산법"],
      ["/guides/lunar-birthday", "음력 생일 찾기"],
      ["/guides/fee-calculation", "수수료 계산법"],
      ["/guides/stacked-discount", "중복 할인 계산법"],
      ["/guides/stock-average", "주식 평단 계산법"],
    ],
  },
  {
    title: "생활 분석",
    links: [
      ["/insights", "생활 분석 전체 보기"],
      ...posts.map((post): [string, string] => ["/insights/" + post.slug, post.title]),
    ],
  },
  {
    title: "서비스 안내",
    links: [
      ["/situations", "상황별 계산기"],
      ["/widgets", "블로그에 계산기 추가"],
      ["/about", "몇이지? 소개"],
      ["/guides/editorial-policy", "검수 및 운영 기준"],
      ["/contact", "문의"],
      ["/privacy", "개인정보처리방침"],
      ["/disclaimer", "면책 안내"],
    ],
  },
];

export default function DirectoryPage() {
  return (
    <main className="min-h-screen bg-[#f7f8fa] px-5 py-10 text-[#191f28]">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm font-bold text-blue-700">← 몇이지? 홈</Link>
        <h1 className="my-7 text-3xl font-black">전체 서비스 보기</h1>
        <div className="grid items-start gap-5 md:grid-cols-2">
          {groups.map(group => (
            <section key={group.title} className="rounded-3xl border border-slate-200 bg-white p-6">
              <h2 className="mb-3 text-lg font-black">{group.title}</h2>
              <ul className="divide-y divide-slate-100">
                {group.links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} prefetch={false} className="flex justify-between gap-3 break-keep py-3 text-sm font-medium leading-6 hover:text-blue-700">
                      {label}<span aria-hidden="true" className="text-blue-600">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
