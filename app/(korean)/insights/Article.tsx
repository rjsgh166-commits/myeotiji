import ArticleShare from "./ArticleShare";
import { evidence, reviewed } from "./evidence";
import { readable } from "./reading";
import { notFound } from "next/navigation";
import Link from "next/link";
import { posts } from "./catalog";
import Visual from "./Visual";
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
    alternates: {
      canonical: url,
      types: { "application/rss+xml": "/rss.xml" },
    },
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
  const basis = evidence[slug];
  const sources = [...(p.sources ?? []), ...(basis.references ?? [])];
  const figure = <Visual slug={slug} {...p.visual} />;
  const related = p.related.map(getPost);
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
          <strong>{readable(p.answer)}</strong>
          <p>{readable(p.context)}</p>
        </div>
        <p className={css.scope}>
          {basis.scope} <a href="#basis">계산 근거 ↓</a>
        </p>
        {slug === "2027" && (
          <nav className={css.jump} aria-label="본문 바로가기">
            <a href="#part-1">최저임금</a>
            <a href="#part-2">중위소득</a>
            <a href="#faq">추석 연휴</a>
          </nav>
        )}
        <p>{readable(p.lead)}</p>
        {p.visual.position === "early" && figure}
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
        <p className={css.takeaway}>{readable(p.takeaway)}</p>
        {p.visual.position === "middle" && figure}
        {p.sections.map(({ heading, paragraphs }, i) => (
          <section id={"part-" + (i + 1)} key={heading}>
            <h2>{heading}</h2>
            {paragraphs.map((text) => (
              <p key={text}>{readable(text)}</p>
            ))}
          </section>
        ))}
        {slug === "lunar-saturday" && <p><Link style={{color:"#164ea0",textDecoration:"underline"}} href="/lunar">음력 생신을 양력으로 바꾼 뒤 아래에서 토요일 비교하기</Link></p>}
        {slug === "repay-or-deposit" && <p><Link href="/loan" style={{color:"#164ea0",textDecoration:"underline"}}>분할상환 대출의 월별 원금과 이자 계산하기</Link></p>}
        {slug === "annual-prepayment" && <p><Link href="/insights/repay-or-deposit" style={{color:"#164ea0",textDecoration:"underline"}}>1천만 원을 한 번 갚을 때 예금보다 유리한 기간 비교하기</Link></p>}
        {slug === "january-leave" && <p><Link href="/annual-leave" style={{color:"#164ea0",textDecoration:"underline"}}>입사일과 기준일을 넣어 개근분 확인하기</Link></p>}
        {slug === "first-year-leave" && <p><Link href="/insights/january-leave" style={{color:"#164ea0",textDecoration:"underline"}}>7월 입사자의 1월 잔액과 회계연도 비례분 비교하기</Link></p>}
        {slug === "deposit-payday" && <p><Link href="/deposit-monthly" style={{color:"#164ea0",textDecoration:"underline"}}>예금 원금별 세후 월평균 이자 계산하기</Link></p>}
        {slug === "couple-pension" && <p><Link href="/insights/deposit-payday" style={{color:"#164ea0",textDecoration:"underline"}}>예금 이자로 생활비를 채울 때 필요한 예비비 비교하기</Link></p>}
        {slug === "workdays-2027" && <p><Link href="/holiday-tracker/2027" style={{color:"#164ea0",textDecoration:"underline"}}>2027년 달력에서 연차로 이어 쉴 날짜 찾기</Link></p>}
        {slug === "2027-no-friday" && <p><Link href="/insights/workdays-2027" style={{color:"#164ea0",textDecoration:"underline"}}>2027년 12개월 출근일과 연차 배치 비교하기</Link></p>}
        {slug === "couple-pension" && <p><Link href="/pension-age" style={{color:"#164ea0",textDecoration:"underline"}}>출생연도로 두 분의 국민연금 개시 나이 비교하기</Link></p>}
        {slug === "pension-gap" && <p><Link href="/insights/couple-pension" style={{color:"#164ea0",textDecoration:"underline"}}>한 분이 이미 연금을 받는다면? 배우자 연금 시작 전후의 생활비 비교</Link></p>}
        {p.visual.position === "late" && figure}
        <section id="faq">
          <h2>{p.faq[0]}</h2>
          <p>{readable(p.faq[1])}</p>
        </section>
        <details className={css.tool}>
          <summary>내 조건으로 계산하기</summary>
          <small>
            본문은 예시 그대로 유지됩니다. 입력값은 이 화면에서만 계산합니다.
          </small>
          <Scenario id={p.model} />
        </details>
        <ArticleShare title={p.title} url={url} date={p.modified ?? p.date} />
        <section id="basis" className={css.basis}>
          <h2>계산 근거와 적용 범위</h2>
          <p>{basis.formula}</p>
          {sources.length > 0 && (
            <ul>
              {sources.map(([href, label]) => (
                <li key={href}>
                  <a href={href}>{label} ↗</a>
                </li>
              ))}
            </ul>
          )}
          <small>
            작성 · 몇이지?　기준일{" "}
            <time dateTime={p.modified ?? p.date}>{p.modified ?? p.date}</time>
            <br />
            검토 · 몇이지? 자체 계산 검산 및 예시 조건 확인 (외부 전문가 감수
            없음)
          </small>
          <details>
            <summary>수정 이력</summary>
            <p>{p.date} 처음 게시</p>
            {p.date <= reviewed && (
              <p>
                {reviewed} 계산 기준과 적용 범위 보완, 직접 입력 및 금액 표시
                개선
              </p>
            )}
          </details>
        </section>
        <section>
          <h2>관련 계산기로 이동</h2>
          <p>계산기는 기본값으로 열립니다. 비교할 조건을 직접 입력해 주세요.</p>
          {p.links.filter(([href]) => (slug !== "lunar-saturday" || href !== "lunar") && (slug !== "repay-or-deposit" || href !== "loan") && (slug !== "january-leave" || href !== "annual-leave") && (slug !== "couple-pension" || href !== "pension-age") && (slug !== "deposit-payday" || href !== "deposit-monthly")).map(([href, label]) => (
            <Link key={href} className={css.cta} href={"/" + href}>
              {label} →
            </Link>
          ))}
        </section>
        <section>
          <h2>함께 읽으면 좋은 글</h2>
          {related.map((item) => (
            <Link
              key={item.slug}
              href={"/insights/" + item.slug}
              className={css.cta}
            >
              {item.title} →
            </Link>
          ))}
        </section>
        <Link href="/insights">목록으로 돌아가기</Link>　
        <Link href="/contact">오류 제보</Link>
      </article>
    </main>
  );
}
