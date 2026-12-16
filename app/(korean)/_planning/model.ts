export const pensionAge = (y:number) =>
  y < 1953 ? 60 : y < 1957 ? 61 : y < 1961 ? 62 : y < 1965 ? 63 : y < 1969 ? 64 : 65;

// Annual rate in thousandths of a percent, tax in hundredths.
// Round the annual and monthly figures separately, not twelve rounded payments.
export function deposit(amount:number, rate:number, tax:number, target=0) {
  const milli = BigInt(Math.round(rate * 1000));
  const numerator = milli * BigInt(10000 - Math.round(tax * 100));
  const denominator = BigInt(12000000000);
  const product = BigInt(amount) * numerator;
  const rounded = (n:bigint) => Number((n + denominator / BigInt(2)) / denominator);
  return {
    gross: rounded(BigInt(amount) * milli * BigInt(10000)),
    net: rounded(product),
    annual: rounded(product * BigInt(12)),
    required: numerator > BigInt(0)
      ? (BigInt(target) * denominator + numerator - BigInt(1)) / numerator
      : null,
  };
}

export function pensionComparison(base:number, years:number) {
  const early = base * (100 - 6*years)/100;
  const late = base * (1000 + 72*years)/1000;
  // First whole month where the later option catches up (constant benefit).
  return {early, late, normalCatch: Math.ceil((100-6*years)*2),
    lateCatch: years*12 + Math.ceil(1000/6)};
}

export type Values = Record<string,number>;
export function retirement(v:Values, delta=0) {
  const factor = (1+v.rate/100)**(1/12);
  const months = (v.end-v.age)*12;
  const balance = [v.asset];
  let present=0, needed=0, exhausted=-1, cash=v.asset;
  for(let m=0;m<months;m++){
    // Spending at the beginning of each month. No borrowing against future income.
    const gap = (v.cost+delta)*(1+v.inflation/100)**(m/12)
      - v.other - (v.age*12+m >= v.start*12 ? v.income : 0);
    present += gap / factor**m;
    needed = Math.max(needed, present);
    if(cash+1e-7<gap && exhausted<0) exhausted=m;
    cash=(cash-gap)*factor;
    if((m+1)%12===0) balance.push(Math.max(0,cash));
  }
  return {needed:Math.ceil(needed-1e-7)||0,exhausted,balance};
}
