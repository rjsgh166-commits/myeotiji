"use client";

import { useEffect, useState } from "react";
import type { IntlLocale } from "../_lib/international";
import useRegionalConsent from "./useRegionalConsent";
import { clearAnalyticsCookies } from "../_lib/regional-consent";
import { REGIONAL_CONSENT_COPY } from "../_lib/regional-consent-copy";
import { usePathname } from "next/navigation";
import { safeSearchReferrer } from "../_lib/analytics-referrer";

const ID = "G-6FC374VXMH";
const KEY = "myeotiji-international-analytics-v1";
const DISABLE = `ga-disable-${ID}`;
const text = {
  "zh-hans": { title: "访问统计设置", allow: "允许访问统计", reject: "关闭访问统计", active: "访问统计已开启", off: "访问统计已关闭", privacy: "隐私说明" },
  en: { title: "Optional visit analytics", body: "Google Analytics visit measurement is enabled by default. You can turn it off below. Calculator inputs are not sent. Advertising features are disabled. You can change this choice here at any time.", allow: "Allow analytics", reject: "Reject analytics", active: "Visit analytics: allowed", off: "Visit analytics: off", privacy: "Privacy details" },
  ja: { title: "任意のアクセス解析", body: "Google Analyticsによる訪問解析は初期設定で有効です。下のボタンで停止できます。計算の入力値は送信せず、広告向け機能は無効です。ここでいつでも選択を変更できます。", allow: "解析を許可", reject: "解析を拒否", active: "訪問解析：許可", off: "訪問解析：停止中", privacy: "プライバシーの詳細" },
  es: { title: "Análisis de visitas", body: "Google Analytics está activado por defecto. Puedes desactivarlo aquí. No enviamos los datos introducidos en las calculadoras. La personalización publicitaria de Analytics está desactivada.", allow: "Permitir análisis", reject: "Desactivar análisis", active: "Análisis activado", off: "Análisis desactivado", privacy: "Privacidad" },
  "pt-br": { title: "Análise de visitas", body: "Google Analytics está ativo por padrão. Você pode desativar abaixo. Os dados inseridos nas calculadoras não são enviados. A personalização de anúncios do Analytics está desativada.", allow: "Permitir análise", reject: "Desativar análise", active: "Análise ativada", off: "Análise desativada", privacy: "Privacidade" },
  id: { title: "Analisis kunjungan", body: "Google Analytics aktif secara default dan dapat dimatikan di sini. Input kalkulator tidak dikirim. Personalisasi iklan Analytics dinonaktifkan.", allow: "Izinkan analisis", reject: "Matikan analisis", active: "Analisis aktif", off: "Analisis nonaktif", privacy: "Privasi" },
  hi: { title: "विज़िट विश्लेषण", body: "Google Analytics सामान्य रूप से चालू है। आप इसे नीचे बंद कर सकते हैं। कैलकुलेटर में भरी जानकारी नहीं भेजी जाती। Analytics में विज्ञापन वैयक्तिकरण बंद है।", allow: "विश्लेषण चालू करें", reject: "विश्लेषण बंद करें", active: "विश्लेषण चालू है", off: "विश्लेषण बंद है", privacy: "गोपनीयता" },
  fr: {"title": "Statistiques de visites", "body": "Google Analytics est activé par défaut. Vous pouvez le désactiver ici. Les valeurs des calculatrices ne sont pas envoyées. La personnalisation publicitaire d’Analytics est désactivée.", "allow": "Activer les statistiques", "reject": "Désactiver les statistiques", "active": "Statistiques activées", "off": "Statistiques désactivées", "privacy": "Confidentialité"},
  ar: {"title": "تحليل الزيارات", "body": "تحليل الزيارات عبر Google Analytics مفعّل افتراضياً ويمكن إيقافه هنا. لا تُرسل مدخلات الحاسبات. تخصيص الإعلانات في Analytics معطّل.", "allow": "تفعيل التحليل", "reject": "إيقاف التحليل", "active": "التحليل مفعّل", "off": "التحليل متوقف", "privacy": "الخصوصية"},
  bn: {"title": "ভিজিট বিশ্লেষণ", "body": "Google Analytics সাধারণভাবে চালু থাকে। এখানে বন্ধ করতে পারেন। ক্যালকুলেটরের ইনপুট পাঠানো হয় না। Analytics-এর বিজ্ঞাপন ব্যক্তিগতকরণ বন্ধ আছে।", "allow": "বিশ্লেষণ চালু করুন", "reject": "বিশ্লেষণ বন্ধ করুন", "active": "বিশ্লেষণ চালু", "off": "বিশ্লেষণ বন্ধ", "privacy": "গোপনীয়তা"},
  ur: {"title": "وزٹ کا تجزیہ", "body": "Google Analytics پہلے سے فعال ہے اور یہاں بند کیا جا سکتا ہے۔ کیلکولیٹر کے اندراجات نہیں بھیجے جاتے۔ Analytics میں اشتہارات کی شخصی تخصیص بند ہے۔", "allow": "تجزیہ فعال کریں", "reject": "تجزیہ بند کریں", "active": "تجزیہ فعال ہے", "off": "تجزیہ بند ہے", "privacy": "رازداری"},
  vi: {"title": "Phân tích lượt truy cập", "body": "Google Analytics được bật mặc định và có thể tắt tại đây. Dữ liệu nhập vào máy tính không được gửi đi. Tính năng cá nhân hóa quảng cáo của Analytics đã tắt.", "allow": "Bật phân tích", "reject": "Tắt phân tích", "active": "Phân tích đang bật", "off": "Phân tích đã tắt", "privacy": "Quyền riêng tư"},
};

type Choice = "allowed" | "denied" | null;
export default function InternationalAnalytics({ locale }: { locale: IntlLocale }) {
  const [choice, setChoice] = useState<Choice>(null);
  const pathname = usePathname();
  const t = text[locale];
  const c = REGIONAL_CONSENT_COPY[locale];
  const regional = useRegionalConsent();
  const enabled = choice === "allowed" && regional.permitted;

  useEffect(() => {
    let saved: Choice = "allowed";
    try { const value = localStorage.getItem(KEY); if (value === "allowed" || value === "denied") saved = value; } catch { /* Memory-only choice when storage is unavailable. */ }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Restore browser-only consent after static hydration.
    setChoice(saved); // Restore an explicit visitor preference after hydration.
  }, []);

  useEffect(() => {
    const target = window as unknown as Record<string, unknown>;
    target[DISABLE] = !enabled;
    window.myeotijiAnalyticsAllowed = enabled;
    if (!enabled) return;
    window.dataLayer = window.dataLayer || [];
    // eslint-disable-next-line prefer-rest-params -- Preserve the Google tag command-queue format.
    window.gtag = function () { window.dataLayer?.push(arguments); };
    window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    window.gtag("js", new Date());
    window.gtag("set", { page_location: `${window.location.origin}${pathname}`, page_referrer: safeSearchReferrer(document.referrer) });
    window.gtag("config", ID, {
      send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_prefix: "myeotiji_intl", cookie_expires: 60 * 60 * 24 * 30,
      ignore_referrer: false, page_referrer: safeSearchReferrer(document.referrer), page_location: `${window.location.origin}${pathname}`,
    });
    const script = document.createElement("script");
    script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
    script.async = true; script.dataset.internationalAnalytics = "true";
    document.head.appendChild(script);
    return () => { target[DISABLE] = true; window.myeotijiAnalyticsAllowed = false; script.remove(); };
    // Configure once per permission change. Page views below handle route changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  useEffect(() => {
    if (regional.cmp === "denied") clearAnalyticsCookies("myeotiji_intl");
  }, [regional.cmp]);

  useEffect(() => {
    if (!enabled) return;
    window.gtag?.("set", { page_location: `${window.location.origin}${pathname}`, page_referrer: safeSearchReferrer(document.referrer) });
    window.gtag?.("event", "page_view", {
      send_to: ID, page_location: `${window.location.origin}${pathname}`, page_path: pathname,
      page_referrer: safeSearchReferrer(document.referrer), page_title: document.title,
    });
  }, [enabled, pathname]);

  function choose(next: Exclude<Choice, null>) {
    (window as unknown as Record<string, unknown>)[DISABLE] = next !== "allowed" || !regional.permitted;
    try { localStorage.setItem(KEY, next); } catch { /* The choice still applies for this page session. */ }
    if (next === "denied") {
      clearAnalyticsCookies("myeotiji_intl");
    }
    setChoice(next);
  }

  return <aside data-analytics-settings data-analytics-permission={enabled ? "allowed" : "blocked"} className="border-t border-slate-200 bg-slate-50 px-5 py-5 text-sm leading-7 text-slate-700">
    <div className="mx-auto max-w-5xl">
      <h2 className="font-bold">{t.title}</h2><p className="mt-1">{c.body}</p>
      <p role="status" className="mt-2">{enabled ? t.active : t.off}</p>
      {choice === "allowed" && !regional.permitted && <p className="mt-2">{c.waiting}</p>}
      <div className="mt-3 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose("allowed")} disabled={choice === "allowed"} className="rounded-lg border border-slate-400 bg-white px-4 py-2 font-semibold disabled:opacity-50">{t.allow}</button>
        <button type="button" onClick={() => choose("denied")} disabled={choice === "denied"} className="rounded-lg border border-slate-400 bg-white px-4 py-2 font-semibold disabled:opacity-50">{t.reject}</button>
        {regional.required === true && ["granted", "denied"].includes(regional.cmp) &&
          <button type="button" onClick={regional.review} className="rounded-lg border border-slate-400 bg-white px-4 py-2 font-semibold">{c.manage}</button>}
        <a href={`/${locale}/privacy`} className="self-center text-blue-700 underline">{t.privacy}</a>
      </div>
    </div>
  </aside>;
}
