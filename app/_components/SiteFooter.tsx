"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

export default function SiteFooter() {
  const pathname = usePathname();
  if (/^\/(en|ja|zh-hans)(\/|$)/.test(pathname)) return null;
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="text-xl font-black tracking-tight text-gray-900">
              몇이지?
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
              일상에서 궁금한 숫자를 계산하고, 그 숫자가 어떻게 나온 것인지까지
              이해할 수 있는 생활 계산기 서비스입니다.
            </p>
          </div>

          <div>
            <p className="text-sm font-bold text-gray-900">서비스</p>
            <div className="mt-3 flex flex-col gap-2 text-sm text-gray-500">
              <Link data-directory="" href="/sitemap" className="hover:text-gray-900">전체 서비스 보기</Link>
              <Link href="/guides" className="hover:text-gray-900">
                계산 가이드
              </Link>
              <Link href="/about" className="hover:text-gray-900">
                몇이지? 소개
              </Link>
              <Link href="/contact" className="hover:text-gray-900">
                문의
              </Link>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold text-gray-900">안내</p>
            <div className="mt-3 flex flex-col gap-2 text-sm text-gray-500">
              <Link href="/privacy" className="hover:text-gray-900">
                개인정보처리방침
              </Link>
              <Link href="/disclaimer" className="hover:text-gray-900">
                계산 결과 및 면책 안내
              </Link>
              <Link href="/guides/editorial-policy" className="hover:text-gray-900">
                콘텐츠 작성·검수 원칙
              </Link>
            </div>
          </div>
        </div>

        <nav aria-label="다국어 계산기" className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5 text-sm">
          <span className="font-bold text-slate-700">다국어 계산기</span>
          <Link href="/en" hrefLang="en" className="text-blue-700 hover:underline">English</Link>
          <Link href="/ja" hrefLang="ja" className="text-blue-700 hover:underline">日本語</Link>
          <Link href="/zh-hans" hrefLang="zh-Hans" className="text-blue-700 hover:underline">简体中文</Link>
        </nav>

        <div className="mt-8 border-t border-gray-100 pt-6 text-xs leading-5 text-gray-400">
          <p>© 2026 몇이지? All rights reserved.</p>
          <p className="mt-1">
            본 사이트의 계산 결과는 일반적인 정보 제공을 위한 참고용입니다.
          </p>
        </div>
      </div>
    </footer>
  );
}
