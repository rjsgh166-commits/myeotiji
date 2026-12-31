import { calculateIncomeTax2026, calculateLocalIncomeTax } from "./incomeTaxTable";
import { WAGE_2027_START } from "../weekly-pay/rules";

export type SalaryPeriod = "2026H2" | "2027H1";
export const SALARY_PERIOD_LABEL: Record<SalaryPeriod, string> = {
  "2026H2": "2026년 7~12월",
  "2027H1": "2027년 1~6월",
};
export function defaultSalaryPeriod(now = Date.now()): SalaryPeriod {
  return now >= WAGE_2027_START ? "2027H1" : "2026H2";
}
export function restoredSalaryPeriod(value: unknown, hasLegacyInputs: boolean): SalaryPeriod | null {
  if (value === "2026H2" || value === "2027H1") return value;
  return hasLegacyInputs ? "2026H2" : null;
}

const floorWon = (value: number) => Math.floor(Math.max(0, value));

export type SalaryResult = {
  monthlyGross: number;
  taxFreeWon: number;
  monthlyTaxable: number;
  nationalPension: number;
  healthInsurance: number;
  longTermCare: number;
  employmentInsurance: number;
  incomeTax: number;
  localIncomeTax: number;
  totalDeduction: number;
  netSalary: number;
};

export function calculateSalary(
  annualSalaryManwon: number,
  monthlyTaxFreeManwon: number,
  familyCount: number,
  childrenCount: number,
  period: SalaryPeriod = "2026H2",
): SalaryResult {
  const annualSalaryWon = Math.max(0, annualSalaryManwon) * 10_000;
  const monthlyGross = annualSalaryWon / 12;
  const taxFreeWon = Math.min(
    Math.max(0, monthlyTaxFreeManwon) * 10_000,
    monthlyGross,
  );
  const monthlyTaxable = Math.max(0, monthlyGross - taxFreeWon);

  // Preserve the existing 2026 H2 result for saved calculations and regressions.
  // 2027 H1: NPS 5%, July 2026–June 2027 standard income limits.
  // NHIS 7.19% total (3.595% employee), LTC exact 0.9994/7.19,
  // Decree 37053 Art. 12: employment insurance 2% total (1% employee).
  const is2027 = period === "2027H1";
  const floorTen = (value: number) => Math.floor(Math.max(0, value) / 10) * 10;
  const estimatedPensionIncome = is2027 ? Math.floor(monthlyTaxable / 1000) * 1000 : monthlyTaxable;
  const pensionBase = Math.min(Math.max(estimatedPensionIncome, 410_000), 6_590_000);
  const nationalPension = monthlyTaxable > 0
    ? (is2027 ? floorTen(pensionBase / 20) : floorWon(pensionBase * 0.0475)) : 0;

  // Notice 2026-280: total monthly wage-based health premium 20,160–9,431,580;
  // employee half. Only assess a positive taxable payroll for this estimate.
  const healthInsurance = is2027
    ? monthlyTaxable > 0 ? floorTen(Math.min(4_715_790, Math.max(10_080, monthlyTaxable * 719 / 20_000))) : 0
    : floorWon(monthlyTaxable * 0.03595);
  const longTermCare = is2027 ? floorTen(healthInsurance * 9994 / 71900) : floorWon(healthInsurance * (0.9448 / 7.19));
  const employmentInsurance = is2027 ? floorTen(monthlyTaxable / 100) : floorWon(monthlyTaxable * 0.009);

  // 2026.03.01 근로소득 간이세액표, as of Dec 31 the latest enacted table.
  const incomeTax = calculateIncomeTax2026(
    monthlyTaxable,
    Math.max(1, familyCount),
    Math.max(0, childrenCount),
  );
  const localIncomeTax = calculateLocalIncomeTax(incomeTax);

  const totalDeduction =
    nationalPension +
    healthInsurance +
    longTermCare +
    employmentInsurance +
    incomeTax +
    localIncomeTax;

  const netSalary = Math.max(0, monthlyGross - totalDeduction);

  return {
    monthlyGross,
    taxFreeWon,
    monthlyTaxable,
    nationalPension,
    healthInsurance,
    longTermCare,
    employmentInsurance,
    incomeTax,
    localIncomeTax,
    totalDeduction,
    netSalary,
  };
}
