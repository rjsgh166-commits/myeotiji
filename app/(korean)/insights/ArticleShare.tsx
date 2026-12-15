"use client";

import { useState } from "react";

export default function ArticleShare({title, url, date}: {title: string; url: string; date: string}) {
  const [status, setStatus] = useState("");
  const [manual, setManual] = useState("");
  const citation = `몇이지? 생활 분석, 「${title}」 (${date})\n${url}`;
  async function copy(value: string, message: string) {
    setManual("");
    try {
      await navigator.clipboard.writeText(value);
      setStatus(message);
    } catch {
      setManual(value);
      setStatus("아래 내용을 선택해 복사해 주세요.");
    }
  }
  async function share() {
    setStatus("");
    setManual("");
    if (navigator.share) {
      try { await navigator.share({ title, url }); return; }
      catch (error) { if (error instanceof Error && error.name === "AbortError") return; }
    }
    await copy(url, "글 링크를 복사했습니다.");
  }
  const style = "min-h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 hover:bg-slate-50";
  return <section data-article-share="" aria-label="글 공유" className="my-6">
    <div className="flex flex-wrap gap-2">
      <button className={style} type="button" onClick={() => copy(citation, "제목과 기준일, 링크를 복사했습니다.")}>출처 복사</button>
      <button className={style} type="button" onClick={share}>글 공유하기</button>
    </div>
    <div role="status" className="mt-2 text-sm text-slate-600">{status}</div>
    {manual && <textarea aria-label="직접 복사할 내용" className="w-full rounded-lg border p-3 text-sm" readOnly rows={4} onFocus={e => e.currentTarget.select()} value={manual} />}
  </section>;
}
