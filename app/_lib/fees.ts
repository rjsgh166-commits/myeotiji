export type Mode = "deduct" | "add" | "grossUp";

export function quote(mode:Mode, amount:string, rate:string, fixedFee:string) {
    if (![amount,rate,fixedFee].every(x=>x.trim() && Number.isFinite(Number(x)))) return null;
    const base = Number(amount);
    const r = Number(rate) / 100;
    const fixed = Number(fixedFee);

    if (base < 0 || r < 0 || fixed < 0 || r >= 1) return null;

    if (mode === "grossUp") {
      const gross = (base + fixed) / (1 - r);
      const fee = gross - base;
      return { fee, gross, net: base, total: gross };
    }

    const fee = base * r + fixed;

    if (mode === "deduct") {
      return { fee, gross: base, net: base - fee, total: base };
    }

    return { fee, gross: base, net: base, total: base + fee };

}

export function settlement(price:number, count:string, cost:string, rate:string, fixed:string) {
  const orders = Number(count);
  const q = quote("deduct",String(price),rate,fixed);
  if (!q || !Number.isSafeInteger(orders) || orders<1 || !cost.trim() || !Number.isFinite(+cost) || +cost<0) return null;
  const net = Math.round(q.net*orders);
  const profit = net-Math.round(+cost*orders);
  const sales = Math.round(price*orders);
  if (![net,profit,sales].every(Number.isSafeInteger)) return null;
  return {net, profit, fees:sales-net, margin:sales ? (100*profit/sales).toFixed(2)+"%" : "—"};
}
