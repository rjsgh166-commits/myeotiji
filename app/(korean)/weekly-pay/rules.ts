export type WageYear = 2026 | 2027;

export const MINIMUM_WAGE: Record<WageYear, number> = {
  2026: 10_320,
  2027: 10_700,
};

// The Korean minimum wage changes at midnight in Korea, not the visitor's time zone.
export const WAGE_2027_START = Date.UTC(2026, 11, 31, 15);

export function defaultWageYear(now = Date.now()): WageYear {
  return now >= WAGE_2027_START ? 2027 : 2026;
}

export function minimumWageSelection(year: WageYear) {
  return { year, hourlyWage: MINIMUM_WAGE[year].toLocaleString("ko-KR") };
}
