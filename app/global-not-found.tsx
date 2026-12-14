import "./globals.css";
import NotFound from "./(korean)/not-found";
import SiteFooter from "./_components/SiteFooter";
import CalculatorQuickNav from "./_components/CalculatorQuickNav";
import { SITE_URL } from "./_lib/site";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "페이지를 찾을 수 없습니다 | 몇이지?",
  robots: { index: false, follow: true },
};

// Keep search and navigation available without loading the advertising layout.
export default function GlobalNotFound() {
  return (
    <html lang="ko">
      <body className="min-h-full bg-gray-50 antialiased">
        <CalculatorQuickNav />
        <NotFound />
        <SiteFooter />
      </body>
    </html>
  );
}
