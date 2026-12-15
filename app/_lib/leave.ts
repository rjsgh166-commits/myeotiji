import {
  addMonths,
  addYears,
  calendarDiff,
  fullMonthsBetween,
  fullYearsBetween,
  parseISODate,
  toUtcMs,
} from "./dateUtils";

function annualDaysForCompletedYears(years: number) {
  if (years < 1) return 0;
  return Math.min(25, 15 + Math.floor((years - 1) / 2));
}

export function entitlement(hireDate:string, referenceDate:string, attendance80:boolean) {
    const hire = parseISODate(hireDate);
    const reference = parseISODate(referenceDate);

    if (!hire || !reference || toUtcMs(hire) > toUtcMs(reference)) return null;

    const service = calendarDiff(hire, reference);
    const completedYears = fullYearsBetween(hire, reference);
    const completedMonths = fullMonthsBetween(hire, reference);

    if (completedYears < 1) {
      const generated = Math.min(11, completedMonths);
      const nextAccrual =
        generated < 11 ? addMonths(hire, generated + 1) : addYears(hire, 1);

      return {
        service,
        current: generated,
        secondary: Math.max(0, 11 - generated),
        secondaryLabel: "첫 1년 내 추가 발생 가능",
        type: "monthly" as const,
        nextDate: nextAccrual,
        completedYears,
      };
    }

    if (!attendance80) {
      return {
        service,
        current: null,
        secondary: null,
        secondaryLabel: "",
        type: "lowAttendance" as const,
        nextDate: addYears(hire, completedYears + 1),
        completedYears,
      };
    }

    const current = annualDaysForCompletedYears(completedYears);

    return {
      service,
      current,
      secondary: Math.max(0, current - 15),
      secondaryLabel: "장기근속 가산분",
      type: "annual" as const,
      nextDate: addYears(hire, completedYears + 1),
      completedYears,
    };

}

export function fiscalGrant(start:string, end:string, eligible:boolean) {
  const hire = parseISODate(start), ref = parseISODate(end);
  if (!hire || !ref || !eligible || toUtcMs(hire)>toUtcMs(ref)) return null;
  const jan = {year:ref.year, month:1, day:1};
  if (hire.year === ref.year) return 0;
  const years = fullYearsBetween(hire, jan);
  if (years) return annualDaysForCompletedYears(years);
  const prev = {...jan, year:hire.year};
  return Math.round(1500*(toUtcMs(jan)-toUtcMs(hire))/(toUtcMs(jan)-toUtcMs(prev)))/100;
}

export function balance(grant:number|null, used:number, wage:number) {
  if (grant===null || ![grant,used,wage].every(n=>Number.isFinite(n)&&n>=0) || used>grant) return null;
  const days = Math.round((grant-used)*100)/100;
  return {days, pay:Math.round(days*wage)};
}
