import { notFound } from "next/navigation";
import Link from "next/link";
import { posts } from "../catalog";
import Scenario from "../Scenario";
import css from "../insights.module.css";
export const dynamicParams = false;
export function generateStaticParams() {
  return posts
    .filter((p) => p.model || p.sections?.length)
    .map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function getPost({ params }: Props) {
  const { slug } = await params;
  const p = posts.find(
    (x) => x.slug === slug && (x.model || x.sections?.length),
  );
  if (!p) notFound();
  return p;
}
export async function generateMetadata(props: Props) {
  const p = await getPost(props);
  const url = "/insights/" + p.slug;
  return {
    title: p.title,
    description: p.intro,
    alternates: { canonical: url },
    openGraph: { type: "article", title: p.title, description: p.intro, url },
  };
}
export default async function Article(props: Props) {
  const p = await getPost(props);
  const next = posts[(posts.indexOf(p) + 1) % posts.length];
  return (
    <main className={css.wrap}>
      <article className={css.story}>
        <Link href="/insights">← 생활 분석 전체 글</Link>
        <h1>{p.title}</h1>
        <small>
          몇이지?　·　{p.category}　·　<time dateTime={p.date}>{p.date}</time>
        </small>
        <p>{p.intro}</p>
        {p.model && (
          <>
            <small>
              가상의 조건으로 계산한 예시입니다. 입력값은 이 화면에서만
              계산합니다.
            </small>
            <Scenario id={p.model} />
          </>
        )}
        {p.sections?.map(({ heading, paragraphs }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </section>
        ))}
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
          다음 글　{next.title} →
        </Link>
        <Link href="/insights">목록으로 돌아가기</Link>　
        <Link href="/contact">오류 제보</Link>
      </article>
    </main>
  );
}
