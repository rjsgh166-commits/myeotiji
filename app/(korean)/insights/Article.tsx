import { notFound } from "next/navigation";
import Link from "next/link";
import { posts } from "./catalog";
import Scenario from "./Scenario";
import { SITE_URL, SITE_NAME } from "../../_lib/site";
import css from "./insights.module.css";
function getPost(slug: string) {
  const p = posts.find((item) => item.slug === slug);
  if (!p) notFound();
  return p;
}
export function articleMetadata(slug: string) {
  const p = getPost(slug);
  const url = "/insights/" + p.slug;
  return {
    keywords: null,
    title: p.title,
    description: p.intro,
    alternates: { canonical: url },
    openGraph: {
      type: "article" as const,
      title: p.title,
      description: p.intro,
      url,
      publishedTime: p.date,
      modifiedTime: p.modified ?? p.date,
    },
    twitter: {
      card: "summary_large_image" as const,
      title: p.title,
      description: p.intro,
      images: [SITE_URL + "/twitter-image.png"],
    },
  };
}
export function Article({ slug }: { slug: string }) {
  const p = getPost(slug);
  const [head, ...rows] = p.comparison;
  const url = SITE_URL + "/insights/" + p.slug;
  const next =
    posts.find((item) => item.slug === p.related) ??
    posts[(posts.indexOf(p) + 1) % posts.length];
  return (
    <main className={css.wrap}>
      <article className={css.story}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: p.title,
              description: p.intro,
              datePublished: p.date,
              dateModified: p.modified ?? p.date,
              mainEntityOfPage: url,
              inLanguage: "ko-KR",
              articleSection: p.category,
              author: {
                "@type": "Organization",
                name: SITE_NAME,
                url: SITE_URL,
              },
            }).replace(/</g, "\\u003c"),
          }}
        />
        <Link href="/insights">← 생활 분석 전체 글</Link>
        <div className={css.byline}>
          <small>
            몇이지? · {p.category} ·{" "}
            <time dateTime={p.modified ?? p.date}>{p.modified ?? p.date}</time>
            {p.modified ? " 수정" : ""}
          </small>
        </div>
        <h1>{p.title}</h1>
        <div className={css.verdict}>
          <strong>{p.answer}</strong>
          <p>{p.context}</p>
        </div>
        <p>{p.lead}</p>
        <table>
          <caption>{p.caption}</caption>
          <thead>
            <tr>
              {head.map((cell) => (
                <th key={cell} scope="col">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([key, a, b]) => (
              <tr key={key}>
                <th scope="row">{key}</th>
                <td>{a}</td>
                <td>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {p.sections.map(({ heading, paragraphs }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </section>
        ))}
        <section>
          <h2>{p.faq[0]}</h2>
          <p>{p.faq[1]}</p>
        </section>
        <details className={css.tool}>
          <summary>내 조건으로 계산하기</summary>
          <small>
            본문은 예시 그대로 유지됩니다. 입력값은 이 화면에서만 계산합니다.
          </small>
          <Scenario id={p.model} />
        </details>
        {p.sources && (
          <section>
            <h2>참고 자료</h2>
            {p.sources.map(([href, label]) => (
              <p key={href}>
                <a className={css.cta} href={href}>
                  {label} ↗
                </a>
              </p>
            ))}
          </section>
        )}
        <section>
          <h2>관련 계산기로 이동</h2>
          <p>계산기는 기본값으로 열립니다. 비교할 조건을 직접 입력해 주세요.</p>
          {p.links.map(([href, label]) => (
            <Link key={href} className={css.cta} href={"/" + href}>
              {label} →
            </Link>
          ))}
        </section>
        <Link href={"/insights/" + next.slug} className={css.cta}>
          {p.related ? "관련 글" : "다음 글"}　{next.title} →
        </Link>
        <Link href="/insights">목록으로 돌아가기</Link>　
        <Link href="/contact">오류 제보</Link>
      </article>
    </main>
  );
}
