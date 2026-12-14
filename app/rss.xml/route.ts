import { posts, type Post } from "../(korean)/insights/catalog";
import { evidence } from "../(korean)/insights/evidence";
import { SITE_URL } from "../_lib/site";

export const dynamic = "force-static";

const escape = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const url = (post: Post) => SITE_URL + "/insights/" + post.slug;
const date = (value: string) =>
  new Date(value + "T00:00:00+09:00").toUTCString();
const paragraph = (text: string) => "<p>" + escape(text) + "</p>";
const heading = (text: string) => "<h2>" + escape(text) + "</h2>";
const link = (href: string, title: string) =>
  '<p><a href="' + escape(href) + '">' + escape(title) + "</a></p>";

// A static reading edition. Interactive inputs and external source links stay on the canonical page.
function body(p: Post) {
  const basis = evidence[p.slug];
  const sources = [...(p.sources ?? []), ...(basis.references ?? [])];
  const visual = heading(p.visual.title) + paragraph(p.visual.note);
  const rows = p.comparison
    .map(
      (cells, i) =>
        "<tr>" +
        cells
          .map((cell, j) => {
            const tag = i === 0 || j === 0 ? "th" : "td";
            return "<" + tag + ">" + escape(cell) + "</" + tag + ">";
          })
          .join("") +
        "</tr>",
    )
    .join("");
  return [
    paragraph(p.answer),
    paragraph(p.context),
    paragraph(basis.scope),
    paragraph(p.lead),
    p.visual.position === "early" ? visual : "",
    "<table><caption>" + escape(p.caption) + "</caption>" + rows + "</table>",
    paragraph(p.takeaway),
    p.visual.position === "middle" ? visual : "",
    ...p.sections.map(
      (section) =>
        heading(section.heading) + section.paragraphs.map(paragraph).join(""),
    ),
    p.visual.position === "late" ? visual : "",
    heading(p.faq[0]),
    paragraph(p.faq[1]),
    link(url(p), "원문에서 그래프 보기 및 내 조건으로 계산하기"),
    heading("계산 근거와 적용 범위"),
    paragraph(basis.formula),
    ...sources.map(([, title]) => paragraph(title)),
    paragraph("몇이지? · 기준일 " + (p.modified ?? p.date)),
    heading("관련 계산기"),
    ...p.links.map(([path, title]) => link(SITE_URL + "/" + path, title)),
    heading("함께 읽으면 좋은 글"),
    ...p.related.map((slug) => {
      const related = posts.find((item) => item.slug === slug);
      if (!related) throw new Error("Unknown related article " + slug);
      return link(url(related), related.title);
    }),
  ].join("\n");
}
export function GET() {
  const latest = posts.slice(0, 30);
  const updated = latest
    .map((p) => p.modified ?? p.date)
    .sort()
    .pop();
  const items = latest
    .map(
      (p) => `<item>
<title>${escape(p.title)}</title>
<link>${escape(url(p))}</link>
<guid isPermaLink="true">${escape(url(p))}</guid>
<category>${escape(p.category)}</category>
<pubDate>${date(p.date)}</pubDate>
<description><![CDATA[${body(p)}]]></description>
</item>`,
    )
    .join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>몇이지? 생활 분석</title>
<link>${SITE_URL}/insights</link>
<atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
<description>연차와 급여, 저축과 대출 등 생활 속 질문을 실제 숫자와 비교표로 풀어봅니다.</description>
<language>ko-KR</language>
${updated ? "<lastBuildDate>" + date(updated) + "</lastBuildDate>" : ""}
${items}
</channel>
</rss>`,
    {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "public, max-age=0, must-revalidate",
      },
    },
  );
}
