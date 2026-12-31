import { defaultWageYear, MINIMUM_WAGE, type WageYear } from "../weekly-pay/rules";

export type SeparationYear = WageYear;
export type Period = "under1" | "1to3" | "3to5" | "5to10" | "over10";
export const defaultSeparationYear = defaultWageYear;

// 대통령령 제37052호 제68조제1항 및 부칙 제2조, 2027-01-01 시행.
// 고용보험법 제46조: 기초일액의 60%. 8시간은 상한 산식의 고정값이다.
export const UNEMPLOYMENT_RULES = {
  2026: { hourly: MINIMUM_WAGE[2026], upper: 68_100 },
  2027: { hourly: MINIMUM_WAGE[2027], upper: MINIMUM_WAGE[2027] * 8 * 1374 * 6 / 10_000 },
} as const;

const paymentDays: Record<Period, { young: number; senior: number }> = {
  under1: { young: 120, senior: 120 },
  "1to3": { young: 150, senior: 180 },
  "3to5": { young: 180, senior: 210 },
  "5to10": { young: 210, senior: 240 },
  over10: { young: 240, senior: 270 },
};

export function calculateUnemployment(year: SeparationYear, wage: number, totalDays: number, dailyHours: number, senior: boolean, period: Period) {
  const hours = Math.min(8, Math.max(1, dailyHours));
  if (!(wage > 0) || !(totalDays > 0) || !Number.isFinite(wage) || !Number.isFinite(totalDays) || !Number.isFinite(hours)) return null;
  const rule = UNEMPLOYMENT_RULES[year];
  const averageDaily = wage / totalDays;
  const raw = averageDaily * 0.6;
  const lower = rule.hourly * 0.8 * hours;
  const exactDaily = Math.max(lower, Math.min(rule.upper, raw));
  // 2026 results retain their existing calculation. For 2027, the calculator
  // conservatively estimates whole won; the statute does not specify daily
  // fractional-won treatment. This is not a claim about the agency's rounding.
  const daily = year === 2027 ? Math.floor(exactDaily) : exactDaily;
  const duration = paymentDays[period][senior ? "senior" : "young"];
  return { averageDaily, raw, lower, daily, exactDaily, duration,
    total: daily * duration, monthlyEquivalent: daily * 30,
    applied: raw > rule.upper ? "상한액 적용" : raw < lower ? "하한액 적용" : "평균임금 60% 적용" };
}
