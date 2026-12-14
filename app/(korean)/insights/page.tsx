import Link from "next/link";
import { posts } from "./catalog";
import Feed from "./Feed";
import css from "./insights.module.css";
export const metadata = {
  title: "생활 분석 | 연차·주거·저축·수수료를 숫자로 비교하기",
  description:
    "2027년 황금연휴, 전세와 월세, 대출 중도상환, 1억 모으기, 판매 수수료 등 생활 속 선택을 비교합니다. 글 속 조건을 직접 바꾸고 관련 계산기로 이어서 계산해 보세요.",
  alternates: {
    canonical: "/insights",
    types: { "application/rss+xml": "/rss.xml" },
  },
};
export default function Hub() {
  return (
    <main className={css.wrap}>
      <Link href="/">← 몇이지? 계산기</Link>
      <h1>생활 분석</h1>
      <p>궁금한 답을 먼저 읽고, 글 아래에서 내 조건으로 다시 계산해 보세요.</p>
      <Feed
        posts={posts.map(
          ({ slug, title, answer, date, art, badge, category }) => ({
            slug,
            title,
            answer,
            date,
            art,
            badge,
            category,
          }),
        )}
      />
    </main>
  );
}
