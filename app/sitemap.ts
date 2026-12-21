import { routeDates } from "./_lib/routeDates";
import { posts } from "./(korean)/insights/catalog";
import type { MetadataRoute } from "next";
import { COUNTRY_TOOLS } from "./_lib/countryTools";

import { SITE_URL } from "./_lib/site";
import { LOCALES, TOOLS, localizedAlternates } from "./_lib/international";
import { INTERNATIONAL_GUIDES, GUIDE_PUBLISHED, countryLanguageTag, guideAlternates, guideHubAlternates, guidePath } from "./_lib/intl-guides";

const localizedUpdated = (locale: string) => ["en", "ja", "zh-hans"].includes(locale) ? "2026-11-13" : "2026-11-14";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/widgets",
    "/job-change",
    "/salary",
    "/retirement",
    "/weekly-pay",
    "/unemployment",
    "/hourly-monthly",
    "/annual-leave",
    "/deposit-monthly",
    "/family-birthday",
    "/pension-age",
    "/retirement-runway",
    "/retirement-goal",
    "/pension-compare",
    "/loan",
    "/compound",
    "/savings-interest",
    "/goal-savings",
    "/stock-average",
    "/fee",
    "/rent-conversion",
    "/median-income",
    "/days",
    "/age",
    "/lunar",
    "/holiday-tracker",
    "/holiday-tracker/2027",
    "/holiday-tracker/2027/chuseok",
    "/holiday-tracker/2027/seollal",
    "/holiday-tracker/2027/pto-1",
    "/holiday-tracker/2027/pto-2",
    "/holiday-tracker/2027/may",
    "/holiday-tracker/2027/october",
    "/situations",
    "/insights",
    ...posts.map(post => "/insights/" + post.slug),
    "/due-date",
    "/discount",
    "/unit-converter",
    "/calorie-burn",
    "/dog-age",
    "/guides",
    "/guides/pension-age",
    "/guides/pension-compare",
    "/guides/retirement-runway",
    "/guides/retirement-goal",
    "/guides/deposit-monthly",
    "/guides/family-birthday",
    "/guides/fee-calculation",
    "/guides/2027-holidays",
    "/guides/age",
    "/guides/lunar-birthday",
    "/guides/stacked-discount",
    "/guides/stock-average",
    "/guides/editorial-policy",
    "/about",
    "/privacy",
    "/contact",
    "/disclaimer",
  ];

  const holidayGuides = new Set([
    "/holiday-tracker/2027",
    "/holiday-tracker/2027/chuseok",
    "/holiday-tracker/2027/seollal",
    "/holiday-tracker/2027/pto-1",
    "/holiday-tracker/2027/pto-2",
    "/holiday-tracker/2027/may",
    "/holiday-tracker/2027/october",
  ]);

  const editorialGuides = new Set([
    "/guides",
    "/guides/pension-age",
    "/guides/pension-compare",
    "/guides/retirement-runway",
    "/guides/retirement-goal",
    "/guides/deposit-monthly",
    "/guides/family-birthday",
    "/guides/fee-calculation",
    "/guides/2027-holidays",
    "/guides/age",
    "/guides/lunar-birthday",
    "/guides/stacked-discount",
    "/guides/stock-average",
    "/guides/editorial-policy",
  ]);

  // Report real content-update dates, not the current build date.
  // Avoid fabricating freshness signals for unchanged URLs.
  const materiallyUpdated: Record<string, string> = {
    "/family-birthday": "2026-12-21",
    "/pension-age": "2026-12-21",
    "/guides": "2026-12-16",
    "/guides/pension-age": "2026-12-16",
    "/guides/pension-compare": "2026-12-16",
    "/guides/retirement-runway": "2026-12-16",
    "/guides/retirement-goal": "2026-12-16",
    "/guides/deposit-monthly": "2026-12-16",
    "/guides/family-birthday": "2026-12-16",
    "/job-change": "2026-12-14",
    "/hourly-monthly": "2026-12-14",
    "/savings-interest": "2026-12-14",
    "/goal-savings": "2026-12-14",
    "/stock-average": "2026-12-14",
    "/fee": "2026-12-14",
    "/median-income": "2026-12-14",
    "/age": "2026-12-14",
    "/lunar": "2026-12-21",
    "/holiday-tracker": "2026-12-14",
    ...Object.fromEntries([...holidayGuides].map(route => [route, "2026-12-21"])),
    "/guides/2027-holidays": "2026-12-21",
    "/discount": "2026-12-14",
    "/unit-converter": "2026-12-14",
    "/calorie-burn": "2026-12-14",
    "/dog-age": "2026-12-14",
    "/insights": posts[0].date,
    ...Object.fromEntries(posts.map(post => ["/insights/" + post.slug, post.modified ?? post.date])),
    "/annual-leave": "2026-12-21",
    "/weekly-pay": "2026-12-14",
    "/retirement": "2026-12-14",
    "/unemployment": "2026-12-14",
    "/salary": "2026-12-14",
    "/loan": "2026-12-14",
    "/compound": "2026-12-21",
    "/rent-conversion": "2026-12-14",
    "/days": "2026-12-21",
    "/due-date": "2026-12-14",
    "/guides/editorial-policy": "2026-12-14",
  };

  const globalPages: MetadataRoute.Sitemap = LOCALES.flatMap(locale => [
    { url: `${SITE_URL}/${locale}`, lastModified: localizedUpdated(locale), changeFrequency: "monthly" as const,
      alternates: { languages: localizedAlternates() } },
    ...TOOLS.map(tool => ({ url: `${SITE_URL}/${locale}/${tool}`, lastModified: ["days", "age", "stock-average", "unit-converter"].includes(tool) ? "2026-12-14" : "2026-11-15",
      changeFrequency: "monthly" as const, alternates: { languages: localizedAlternates(tool) } })),
  ]);

  const koreanPages: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    ...(materiallyUpdated[route] ? { lastModified: materiallyUpdated[route] } : {}),
    changeFrequency:
      route === ""
        ? "weekly"
        : holidayGuides.has(route) || editorialGuides.has(route)
          ? "weekly"
          : ["/about", "/privacy", "/contact", "/disclaimer"].includes(route)
            ? "yearly"
            : "monthly",
    priority:
      route === ""
        ? 1
        : holidayGuides.has(route)
          ? 0.9
          : editorialGuides.has(route)
            ? 0.85
            : ["/about", "/privacy", "/contact", "/disclaimer"].includes(route)
              ? 0.4
              : 0.8,
  }));

  const countryPages: MetadataRoute.Sitemap = COUNTRY_TOOLS.map(entry => ({
    url: `${SITE_URL}/${entry.locale}/${entry.region}/${entry.id}`,
    lastModified: entry.updated,
    changeFrequency: "monthly" as const,
    alternates: { languages: { [countryLanguageTag(entry.locale)]: `${SITE_URL}/${entry.locale}/${entry.region}/${entry.id}` } },
  }));

  const guidePages: MetadataRoute.Sitemap = INTERNATIONAL_GUIDES.map(guide => ({
    url: SITE_URL + guidePath(guide), lastModified: guide.updated, changeFrequency: "monthly",
    alternates: { languages: guideAlternates(guide) },
  }));
  const guideHubs: MetadataRoute.Sitemap = LOCALES.flatMap(locale => [
    { url: `${SITE_URL}/${locale}/guides`, lastModified: ["en", "ja", "zh-hans"].includes(locale) ? GUIDE_PUBLISHED : "2026-11-14", changeFrequency: "monthly" as const,
      alternates: { languages: guideHubAlternates() } },
    { url: `${SITE_URL}/${locale}/guides/editorial-policy`, lastModified: ["en", "ja", "zh-hans"].includes(locale) ? GUIDE_PUBLISHED : "2026-11-14", changeFrequency: "yearly" as const,
      alternates: { languages: guideHubAlternates("/editorial-policy") } },
  ]);

  const pages: MetadataRoute.Sitemap = [...koreanPages, ...globalPages, ...countryPages, ...guidePages, ...guideHubs, ...LOCALES.flatMap(locale => ["privacy", "terms", "contact"].map(page => ({ url: `${SITE_URL}/${locale}/${page}`, lastModified: locale !== "zh-hans" && page === "privacy" ? "2026-11-15" : localizedUpdated(locale), changeFrequency: "yearly" as const })))];

  const history = routeDates();
  const linked = new Map<string, string>();
  for (const post of posts) {
    const date = post.modified ?? post.date;
    for (const [tool] of post.links) {
      const key = "/" + tool;
      if (date > (linked.get(key) ?? "")) linked.set(key, date);
    }
  }
  // Dates of the initial rollout, not today's build date.
  const rollout = "2026-12-15";
  const changed = new Set<string>([
    "", "/widgets", "/retirement", "/stock-average", "/insights",
    ...posts.map(p => "/insights/" + p.slug),
    ...linked.keys(),
    ...LOCALES.map(locale => "/" + locale),
    ...LOCALES.filter(locale => !["en", "ja", "zh-hans"].includes(locale)).map(locale => "/" + locale + "/guides"),
    "/en/days", "/en/age", "/en/compound", "/en/unit-converter", "/ja/age", "/ja/days",
    "/ja/unit-converter", "/zh-hans/age", "/zh-hans/discount", "/zh-hans/unit-converter",
    "/es/days", "/fr/days", "/en/guides/stacked-discounts", "/zh-hans/guides/stacked-discounts",
  ]);
  return pages.map(page => {
    const key = page.url.slice(SITE_URL.length);
    const declared = page.lastModified instanceof Date ? page.lastModified.toISOString().slice(0,10) : page.lastModified;
    const latest = [declared, history.get(key), linked.get(key), changed.has(key) ? rollout : ""]
      .filter((date): date is string => !!date).sort().pop();
    return latest ? { ...page, lastModified: latest } : page;
  });
}
