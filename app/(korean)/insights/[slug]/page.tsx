import { Article, articleMetadata } from "../Article";
import { posts } from "../catalog";
export const dynamicParams = false;
export function generateStaticParams() {
  return posts.filter((p) => p.slug !== "2027").map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  return articleMetadata((await params).slug);
}
export default async function Page({ params }: Props) {
  return <Article slug={(await params).slug} />;
}
