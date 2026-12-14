const n = (v: number, d = 0) =>
    v.toLocaleString("ko-KR", {
      maximumFractionDigits: d,
      minimumFractionDigits: d,
    }),
  w = (v: number) => n(v) + "원",
  man = (v: number) => n(v / 10000, 1) + "만 원";
const table = (heads: string[], rows: [boolean, string, string, string][]) => ({
  heads,
  rows,
});
const bars = (rows: [string, number][], format: (value: number) => string) =>
  rows.map(([label, value]) => ({ label, value, text: format(value) }));
type Model = {
  base: string;
  fields: [string, number, number, number, number, string][];
  calc: (
    values: number[],
  ) => [
    string,
    string,
    string,
    string,
    ReturnType<typeof table>,
    string,
    string,
    ReturnType<typeof bars>,
    string,
    string,
  ];
};
export const models: Record<string, Model> = {
  "commute-pay": {
    base: "현재 회사는 편도 30분, 주 5일 출근입니다. 두 회사 모두 주 40시간 근무하고 연 52주로 환산합니다. 복지와 상여의 차이는 없다고 가정합니다.",
    fields: [
      ["현재 월 실수령액", 200, 700, 10, 320, "만 원"],
      ["이직 제안 월 실수령액", 200, 800, 5, 350, "만 원"],
      ["새 회사 편도 시간", 0, 120, 5, 60, "분"],
      ["새 회사 주 출근일", 0, 5, 1, 5, "일"],
      ["이직 후 매월 더 드는 비용", 0, 50, 1, 10, "만 원"],
    ],
    calc: ([pay, offer, t, d, c]) => {
      const hours = (k: number) => 40 + (t * k) / 30,
        need = (k: number) => (pay * hours(k)) / 45 + c,
        delta = offer - need(d),
        ok = [0, 1, 2, 3, 4, 5].filter((k) => offer + 1e-7 >= need(k)),
        extra = (hours(d) - 45) * 52;
      return [
        "실질시급을 유지할 월 실수령액",
        w(Math.ceil(need(d) * 10000 - 1e-7)),
        Math.abs(delta) < 1e-7
          ? "제안액이 현재 실질시급을 유지하는 기준과 같습니다."
          : "제안액은 기준보다 월 " +
            w(Math.abs(delta) * 10000) +
            (delta > 0 ? " 높습니다." : " 낮습니다."),
        "며칠까지 출근할 수 있을까?",
        table(
          ["주 출근", "주 근무+이동", "필요 월 실수령"],
          [0, 1, 2, 3, 4, 5].map((k) => [
            k === d,
            k + "일",
            n(hours(k), 1) + "시간",
            w(Math.ceil(need(k) * 10000 - 1e-7)),
          ]),
        ),
        ok.length
          ? "현재 제안액으로 실질시급이 유지되는 범위는 " +
            (ok.length === 1
              ? "완전 재택일 때뿐입니다."
              : "주 " + Math.max(...ok) + "일 출근까지입니다.")
          : "완전 재택이어도 추가 비용을 빼면 기존 실질시급에 못 미칩니다.",
        "출근 시간이 연간 얼마나 달라질까?",
        bars(
          [
            ["현재 이동시간", 260],
            ["이직 후 이동시간", (hours(d) - 40) * 52],
          ],
          (v) => n(v, 1) + "시간",
        ),
        Math.abs(extra) < 1e-6
          ? "연간 이동시간이 같습니다."
          : "이동시간은 연 " +
            n(Math.abs(extra), 1) +
            "시간 " +
            (extra > 0 ? "늘어납니다." : "줄어듭니다.") +
            " 수습 기간에 재택이 불가능하다면 주 5일 행도 확인하세요.",
        "현재 주당 총시간은 40 + 30 × 2 × 5 ÷ 60 = 45시간입니다. 새 회사의 필요 월 실수령액은 현재 월 실수령액 × 새 회사 주당 총시간 ÷ 45 + 추가 비용입니다. 원 미만은 올립니다. 월급은 교통비 등 기존 고정 업무비를 차감한 기준으로 입력하세요. 출근일을 바꿔도 비용은 자동으로 바뀌지 않습니다. 실제 휴일과 초과근무는 제외했습니다.",
      ];
    },
  },
  "loan-balance": {
    base: "두 조건 모두 같은 고정금리, 거치 없는 원리금균등상환입니다. 선택한 해의 마지막 회차를 낸 직후 전액 상환한다고 가정합니다.",
    fields: [
      ["대출 원금", 1, 8, 0.5, 3, "억 원"],
      ["연 금리", 0, 8, 0.25, 4, "%"],
      ["이사 시점", 1, 30, 1, 5, "년 후"],
    ],
    calc: ([p, r, y]) => {
      const P = p * 1e8,
        i = r / 1200;
      function loan(term: number, year: number) {
        const m = i ? (P * i) / (1 - (1 + i) ** (-12 * term)) : P / (12 * term);
        let b = P,
          interest = 0;
        for (let k = 0; k < year * 12; k++) {
          interest += b * i;
          b -= m - b * i;
        }
        return { m, b: Math.max(0, b), interest };
      }
      const a = loan(30, y),
        b = loan(40, y),
        saved = (a.m - b.m) * 12 * y,
        more = b.b - a.b,
        cost = b.interest - a.interest;
      return [
        y + "년 뒤 40년 대출에 더 남은 원금",
        man(more),
        "40년을 선택하면 매달 " +
          w(a.m - b.m) +
          "을 덜 냅니다. 그동안 낸 이자는 " +
          (r ? man(cost) + " 더 많습니다." : "두 경우 모두 0원입니다."),
        y + "년 뒤 정산표",
        table(
          ["항목", "30년", "40년"],
          (
            [
              ["매월 상환액", a.m, b.m],
              ["납입 원금", P - a.b, P - b.b],
              ["누적 이자", a.interest, b.interest],
              ["남은 원금", a.b, b.b],
            ] as const
          ).map(([label, x, z], j) => [j === 3, label, man(x), man(z)]),
        ),
        "40년 대출로 아낀 월 납입액을 그대로 모으면 " +
          man(saved) +
          "입니다. 이 돈을 잔액 차이에서 빼면 " +
          man(cost) +
          "이 남습니다. 이 금액이 추가 이자입니다.",
        "이사를 늦출 때 추가 이자는?",
        bars(
          [...new Set([1, 5, 10, 20, y])]
            .sort((a, b) => a - b)
            .map((t) => [
              t + "년 후",
              loan(40, t).interest - loan(30, t).interest,
            ]),
          man,
        ),
        "집값과 매도 비용이 같다면 남은 원금이 많을수록 매각 직후 손에 쥐는 금액이 줄어듭니다. 월 납입액 차이를 별도로 저축했는지도 함께 보세요.",
        "월 금리는 연 금리 ÷ 12입니다. 매월 직전 잔액에 월 금리를 곱해 이자를 구하고, 월 상환액에서 이자를 뺀 만큼 원금을 줄였습니다. 금리 0%는 원금을 개월 수로 나눕니다. 중도상환수수료·운용수익·금리 변동을 제외한 명목금액입니다. 계산은 반올림 전 값으로 하고 화면에서만 반올림합니다.",
      ];
    },
  },
  "bonus-interest": {
    base: "매월 초 같은 금액을 납입하고 만기에 단리 이자를 받는 가상의 두 상품입니다. 기본금리와 납입 기간은 같고, 우대금리가 모든 납입분에 적용됩니다.",
    fields: [
      ["월 납입액", 10, 200, 5, 50, "만 원"],
      ["납입 기간", 6, 36, 6, 12, "개월"],
      ["우대금리 차이", 0, 4, 0.1, 1, "%p"],
      ["월 추가 비용", 0, 20000, 500, 3000, "원"],
      ["가정한 이자 세율", 0, 30, 0.1, 15.4, "%"],
    ],
    calc: ([p, m, r, c, t]) => {
      const gain = (v: number, k: number) =>
          ((((v * 10000 * r) / 1200) * k * (k + 1)) / 2) * (1 - t / 100),
        g = gain(p, m),
        net = g - c * m,
        limit = Math.floor(g / m + 1e-8);
      return [
        "추가 이자 안에서 쓸 수 있는 월 비용",
        w(limit) + "까지",
        "만기까지 세후 이자는 " +
          w(g) +
          " 늘고 추가 지출은 " +
          w(c * m) +
          "입니다. " +
          (Math.abs(net) < 0.5
            ? "원 단위로는 차이가 없습니다."
            : w(Math.abs(net)) + (net > 0 ? "이 남습니다." : "이 더 듭니다.")),
        "납입 기간에 따라 달라지는 손익",
        table(
          ["기간", "세후 추가 이자", "비용 차감 후"],
          [6, 12, 18, 24, 30, 36].map((k) => [
            k === m,
            k + "개월",
            w(gain(p, k)),
            w(gain(p, k) - c * k),
          ]),
        ),
        "첫 납입금에는 " +
          m +
          "개월, 마지막 납입금에는 1개월의 이자가 붙습니다. 원금 전체에 우대금리를 한 번 곱하면 이자 차이를 정확히 구할 수 없습니다.",
        "한 달 납입액을 바꾸면?",
        bars(
          [...new Set([20, 50, 100, p])]
            .sort((a, b) => a - b)
            .map((v) => [v + "만 원 납입", Math.floor(gain(v, m) / m + 1e-8)]),
          w,
        ),
        "막대는 각 납입액에서 감당할 수 있는 월 추가 비용입니다. 예를 들어 이미 이용하는 통신비 자동이체만 바꾸면 추가 지출은 0원으로 놓고 비교하세요.",
        "세후 추가 이자 = 월 납입액 × (금리 차이 ÷ 100) ÷ 12 × 개월 수 × (개월 수 + 1) ÷ 2 × (1 − 세율 ÷ 100). 월 비용 한도는 세후 추가 이자를 개월 수로 나누고 원 미만을 버립니다. 실제 상품의 납입 한도, 우대 적용 기간, 과세·절사 방식, 중도해지 조건에 따라 결과가 달라집니다.",
      ];
    },
  },
};
