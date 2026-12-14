// Argument is denominated in ten-thousands of won.
export function formatMan(value: number) {
  const amount = Math.round(value * 10) / 10;
  if (!amount) return "0원";
  const sign = amount < 0 ? "−" : "";
  const v = Math.abs(amount);
  const eok = Math.floor(v / 10000);
  const rest = Math.round((v - eok * 10000) * 10) / 10;
  const part =
    rest % 1000 === 0 ? rest / 1000 + "천" : rest.toLocaleString("ko-KR");
  return (
    sign +
    [eok ? eok + "억" : "", rest ? part + "만" : "", "원"]
      .filter(Boolean)
      .join(" ")
  );
}
