import Link from "next/link";
import { posts } from "../(korean)/insights/catalog";

export default function RelatedInsights({ tool }: { tool: string }) {
  const items = posts.filter(p => p.links.some(([key]) => key === tool)).slice(0, 3);
  if (!items.length) return null;
  return (
    <section data-related-insights="" className="mx-auto my-6 max-w-4xl px-4" aria-label="관련 생활 분석">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">관련 생활 분석</h2>
          <Link href="/insights" className="py-2 text-sm font-semibold text-blue-700">전체 보기 →</Link>
        </div>
        <ul className="mt-2 divide-y divide-slate-100">
          {items.map(p => <li key={p.slug}>
            <Link href={`/insights/${p.slug}`} className="flex items-center justify-between gap-4 py-3 text-sm font-semibold leading-6 break-keep text-slate-800 hover:text-blue-700 sm:text-base">
              {p.title}<span aria-hidden="true" className="text-blue-600">→</span>
            </Link>
          </li>)}
        </ul>
      </div>
    </section>
  );
}
