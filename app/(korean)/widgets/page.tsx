import type { Metadata } from "next";
import Builder from "./Builder";

const title = "블로그용 무료 계산기 위젯 6종";
const description = "블로그와 웹사이트에 복리, 적금, 대출이자, 할인율, 디데이, 주식 평단 계산기를 추가하세요. 테마를 선택하고 미리보기에서 직접 계산한 뒤 HTML 코드를 복사할 수 있습니다.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/widgets" },
  openGraph: { title, description, url: "/widgets", type: "website" },
  twitter: { card: "summary", title, description }
};

export default function Widgets() {
  return <main className="min-h-screen bg-[#f7f8fa] scheme-light"><div className="mx-auto max-w-5xl px-4 py-10 text-slate-900 sm:px-8 sm:py-16">
    <p className="mb-3 text-sm font-bold text-blue-700">몇이지? · 블로그 도구</p>
    <h1 className="text-3xl font-black tracking-tight sm:text-4xl">무료 계산기 위젯</h1>
    <p className="mt-3 max-w-2xl text-base leading-7 break-keep text-slate-600">글을 읽는 자리에서 독자가 직접 계산할 수 있어요. 계산기와 색상을 고른 뒤 HTML 코드를 붙여 넣으세요.</p>
    <Builder />
    <section className="mt-10 space-y-3 text-sm leading-6 break-keep text-slate-600">
      <h2 className="text-lg font-bold text-slate-900">블로그에 넣는 방법</h2>
      <ol className="list-decimal space-y-2 pl-5">
        <li>미리보기에서 계산을 확인하고 삽입 코드를 복사하세요. 입력한 숫자는 코드에 포함되지 않습니다.</li>
        <li>글 편집기의 HTML 모드 또는 사용자 정의 HTML 블록에 붙여 넣으세요.</li>
        <li>게시 전 모바일에서도 확인하세요. 너비는 본문에 맞춰 최대 600px까지 조절되며, 권장 최소 너비는 300px입니다.</li>
      </ol>
      <p>외부 iframe이 차단되는 편집기에서는 계산기 링크를 복사해 본문에 넣으세요. 위젯은 입력값을 브라우저에서 계산하며 광고와 분석 스크립트를 포함하지 않습니다.</p>
    </section>
  </div></main>;
}
