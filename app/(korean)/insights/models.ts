import { formatMan } from "./money";
const n = (v: number, d = 0) =>
    v.toLocaleString("ko-KR", {
      maximumFractionDigits: d,
      minimumFractionDigits: d,
    }),
  w = (v: number) => n(v) + "원",
  man = (v: number) => formatMan(v / 10000);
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
import { buildHolidayMap, toKey } from "../../_lib/holidayEngine";
function longest(limit: number, noFriday: boolean) {
  const holidays = buildHolidayMap(2027);
  const days = Array.from({ length: 365 }, (_, i) => {
    const date = new Date(2027, 0, i + 1),
      dow = date.getDay();
    return {
      label: date.getMonth() + 1 + "/" + date.getDate(),
      off: dow === 0 || dow === 6 || holidays.has(toKey(date)),
      fri: dow === 5,
    };
  });
  let length = 0,
    range = "",
    used: string[] = [],
    ties = 0;
  for (let i = 0; i < days.length; i++) {
    const leave: string[] = [];
    for (let j = i; j < days.length; j++) {
      const d = days[j];
      if (!d.off) {
        if (leave.length === limit || (noFriday && d.fri)) break;
        leave.push(d.label);
      }
      const count = j - i + 1;
      if (count > length) {
        length = count;
        ties = 1;
        range = days[i].label + "~" + d.label;
        used = [...leave];
      } else if (count === length) {
        ties++;
        if (leave.length < used.length) {
          range = days[i].label + "~" + d.label;
          used = [...leave];
        }
      }
    }
  }
  return { length, range, leave: used.join(", ") || "없음", ties };
}
function deposit(target: number, months: number, rate: number) {
  const i = rate / 1200;
  return Math.ceil(
    i ? (target * i) / Math.expm1(months * Math.log1p(i)) : target / months,
  );
}
function mortgage(balance: number, years: number, rate: number, extra: number) {
  const i = rate / 1200,
    payment = i
      ? (balance * i) / -Math.expm1(-years * 12 * Math.log1p(i))
      : balance / (years * 12);
  let months = 0,
    interest = 0,
    paid = 0;
  while (balance > 0.0001 && months < years * 12) {
    const cost = balance * i;
    interest += cost;
    balance = Math.max(0, balance + cost - payment);
    if (++months % 12 === 0) {
      const amount = Math.min(balance, extra);
      balance -= amount;
      paid += amount;
    }
  }
  return { months, interest, paid, payment };
}
const day = (x: number) => x + "일",
  month = (x: number) => x + "개월";
const duration = (v: number) =>
  v < 12
    ? month(v)
    : Math.floor(v / 12) + "년" + (v % 12 ? " " + month(v % 12) : "");
const previous = [
  2564238, 4199292, 5359036, 6494738, 7556719, 8555952, 9515150,
];
const current = [
  2736042, 4480645, 5718091, 6929885, 8063019, 9129201, 10152665,
];
export const models: Record<string, Model> = {
  birthdaySaturday:{
    base:"음력을 양력으로 바꾼 뒤 양력 생신을 입력하세요. 당일 모임도 허용합니다.",
    fields:[["양력 연도",1901,2099,1,2027,"년"],["양력 월",1,12,1,4,"월"],["양력 일",1,31,1,16,"일"]],
    calc:([y,m,d])=>{
      const day=new Date(Date.UTC(y,m-1,d)).getUTCDay();
      const back=(day+1)%7, forward=back===0?0:7-back;
      const near=back<forward?-back:forward;
      const date=(offset:number)=>{
        const t=new Date(Date.UTC(y,m-1,d+offset));
        return (t.getUTCFullYear()===y?"":String(t.getUTCFullYear()).slice(-2)+".")+(t.getUTCMonth()+1)+"/"+t.getUTCDate();
      };
      const diff=(x:number)=>x===0?"당일":Math.abs(x)+"일 "+(x<0?"전":"후");
      return ["가장 가까운 토요일 (월/일)",date(near),
        "생신은 "+"일월화수목금토"[day]+"요일입니다. "+(near>0?"넘기지 않으려면 "+date(-back)+"에 모이세요.":"두 기준이 같습니다."),
        "모임 날짜 비교",table(["조건","월/일","차이"],[[false,"당일·이전",date(-back),diff(-back)],[true,"가까운 날",date(near),diff(near)]]),
        "다른 해는 연도 끝 두 자리와 점을 앞에 붙입니다.",
        "생신과의 거리 (일)",bars([["당일·이전",back],["가까운 날",Math.abs(near)]],v=>v+"일"),
        "0일부터 6일까지 한 눈금은 하루입니다. 짧을수록 생신에 가깝습니다.",
        "직전 토요일부터 지난 일수와 다음 토요일까지 남은 일수를 비교합니다. 토요일이면 두 결과 모두 당일입니다."];
    }
  },
  leavePay:{
    base:"정산할 수 있는 연차를 모두 쓰는 경우와 모두 수당으로 받는 경우를 비교합니다. 퇴사일과 급여가 같으면 추가 급여는 0원으로 두세요.",
    fields:[["남은 연차",1,40,1,5,"일"],["하루 세전 수당",1,1000000,1,120000,"원"],["모두 쓸 때 추가 급여",0,40000000,1,0,"원"]],
    calc:([days,rate,extra])=>{
      const cash=days*rate, gap=cash-extra;
      const fmt=(v:number)=>v%10000===0?man(v):w(v);
      const partial=Math.floor(days/2);
      return [gap===0?"두 선택의 차이":gap>0?"수당으로 받을 때 더 받는 돈":"모두 쓸 때 더 받는 돈",fmt(Math.abs(gap)),
        gap===0?"세전 금액이 같습니다.":"추가 급여가 "+fmt(cash)+"이면 두 선택이 같습니다.",
        "퇴사일 고정 시 미사용 수당",table(["사용","남음","세전 수당"],[...new Set([0,partial,days])].map(d=>[false,d+"일",days-d+"일",fmt((days-d)*rate)])),
        "표는 월급이 같은 경우입니다. 아래 막대에는 입력한 추가 급여도 반영합니다.",
        "공통 급여를 뺀 세전 금액",bars([["전액 수당",cash],["모두 사용",extra]],fmt),
        "두 막대는 0원에서 시작합니다. 긴 쪽이 더 많이 받습니다.",
        "전액 수당은 잔여 일수와 하루 단가의 곱입니다. 모두 사용할 때의 추가 급여는 수당을 제외한 세전 급여 차액입니다."];
    }
  },
  repayDeposit:{
    base:"같은 기간의 연 금리를 넣으세요. 수수료는 은행에서 조회한 원화 금액입니다. 원금은 만 원 단위입니다.",
    fields:[["여유자금",1,100000,1,1000,"만 원"],["대출 연 금리",0,20,0.01,4,"%"],["예금 연 금리",0,15,0.01,3,"%"],["비교 기간",1,36,1,12,"개월"],["중도상환수수료",0,30000000,1,80000,"원"]],
    calc:([principal,loanRate,depositRate,months,fee])=>{
      const saved=Math.round(principal*Math.round(loanRate*100)*months/12);
      const interest=Math.round(principal*Math.round(depositRate*100)*months*846/12000);
      const limit=saved-interest, gain=limit-fee;
      const cash=(x:number)=>[Math.floor(x/1e8)+"억",n(Math.floor(x%1e8/1e4))+"만",n(x%1e4)].filter(t=>!["0억","0만","0"].includes(t)).join(" ").replace(/(억|만)$/,"$1 ").replaceAll(" "," ")+"원";
      const money=(x:number)=>x?cash(x):"0원";
      return [months+"개월 비교",gain===0?"같음":gain>0?"상환 유리":"예금 유리",
        gain?"차이는 "+money(Math.abs(gain))+"입니다.":"두 선택의 손익이 같습니다.",
        "비용과 이자 (원)",table(["항목","상환","예금"],[[false,"이자",n(saved),n(interest)],[false,"비용",n(fee),"0"],[true,"순이득",n(saved-fee),n(interest)]]),
        limit<0?"수수료가 없어도 예금이 유리합니다.":"수수료가 "+money(limit)+"이면 손익이 같습니다.",
        "상환이 유리하려면?",bars([["아끼는 이자",saved],["세후 이자 + 수수료",interest+fee]],money),
        "0원부터 같은 비율입니다. 위 막대가 더 길면 상환이 유리합니다.",
        "대출 이자 절감액에서 수수료와 포기할 세후 예금 이자를 차감합니다. 원금은 양쪽에서 제외합니다."];
    }
  },
  january:{
    base:"2026년 7월 입사 후 개근한 경우입니다. 두 기준을 함께 비교하도록 사용량은 공통으로 가능한 0~5일만 입력합니다.",
    fields:[["7월 입사일",1,31,1,15,"일"],["이미 쓴 연차",0,5,1,3,"일"],["쉬고 싶은 기간",1,15,1,3,"일"]],
    calc:([day,used,want])=>{
      const days=(Date.UTC(2027,0,1)-Date.UTC(2026,6,day))/86400000;
      const monthly=day===1?6:5, bonus=Math.ceil(15*days/365);
      const hire=monthly-used, fiscal=hire+bonus;
      const label=(x:number)=>x+"일";
      const gap=(v:number)=>v<want?label(want-v)+" 부족":v===want?"딱 맞음":label(v-want)+" 남음";
      return ["1월 1일 잔액 차이",label(bonus),"개근 "+label(monthly)+"에서 "+label(used)+"을 뺀 뒤 회계연도 예시에만 비례분을 더합니다.",
        label(want)+" 휴가 계획",table(["기준","잔액","계획 대비"],[[false,"입사일",label(hire),gap(hire)],[false,"회계연도",label(fiscal),gap(fiscal)]]),
        "재직 "+label(days)+"에 해당하는 비례분을 하루 단위로 올린 예시입니다.",
        "1월 1일 잔액 비교",bars([["입사일",hire],["회계연도",fiscal]],label),
        "두 막대는 0일부터 "+label(fiscal)+"까지입니다. 희망 휴가는 아직 빼지 않았습니다.",
        "7월 1일 입사자는 6개월, 나머지는 5개월을 채웠습니다. 비례분은 15 × 재직 일수 ÷ 365를 올립니다."];
    }
  },
  payday:{
    base:"원금은 만 원, 매달 부족한 생활비는 원으로 입력하세요. 12개월 동안 이자를 받고 나서 생활비를 씁니다.",
    fields:[["예금 원금",0,100000,1,10000,"만 원"],["월지급식 연 금리",0,12,0.01,2.4,"%"],["만기식 연 금리",0,12,0.01,2.6,"%"],["월 부족액",0,10000000,1,200000,"원"]],
    calc:([principal,a,b,cost])=>{
      const net=(rate:number,periods:number)=>Math.round(principal*Math.round(rate*100)*846/(1000*periods));
      const monthly=net(a,12), end=net(b,1);
      const reserve=(regular:number,last:number)=>{
        let balance=0, low=0;
        for(let m=1;m<=12;m++){balance+=regular+(m===12?last:0)-cost; low=Math.min(low,balance);}
        return Math.abs(low);
      };
      const first=reserve(monthly,0), second=reserve(0,end), diff=end-monthly*12;
      const won=(v:number)=>[Math.floor(v/1e8)+"억",Math.floor(v%1e8/1e4).toLocaleString("ko-KR")+"만",n(v%10000)].filter(t=>!["0억","0만","0"].includes(t)).join(" ").replace(/(억|만)$/,"$1 ")+"원";
      const cash=(v:number)=>v?won(v).replaceAll(" ","\u00a0"):"0원";
      return ["월지급식 예비비",cash(first),"만기식 예비비는 "+cash(second)+"입니다.",
        "세후 입금액 (원)",table(["지급","매회(1~11)","12번째"],[[false,"매월",n(monthly),n(monthly)],[false,"만기","0",n(end)]]),
        diff===0?"연간 세후 이자가 같습니다.":(diff>0?"만기식":"월지급식")+"의 세후 이자가 연간 "+cash(Math.abs(diff))+" 더 많습니다.",
        "처음 필요한 예비비",bars([["매월",first],["만기",second]],cash),
        "0원에서 시작합니다. 긴 막대가 더 많은 예비비를 뜻합니다.",
        "매달 이자를 더하고 생활비를 뺀 뒤 가장 크게 모자라는 금액을 찾습니다."];
    }
  },
  workdays:{
    base:"9월에 원래 출근할 19일 중 서로 다른 날짜만 세세요. 다른 달에는 추가 휴무가 없다고 봅니다.",
    fields:[["9월 회사 휴무",0,19,1,1,"일"],["9월 개인 연차",0,19,1,1,"일"]],
    calc:([company,leave])=>{
      const extra=company+leave, days=Math.max(0,19-extra);
      return ["9월 출근",days+"일",extra>19?"19일을 초과했습니다. 중복 날짜를 빼고 입력하세요.":days===18?"2월·5월과 같습니다.":days<18?"2월·5월보다 "+(18-days)+"일 적습니다.":"2월·5월보다 하루 많습니다.",
        "9월 휴무 적용 순서",table(["조건","더 쉰 날","출근"],[[false,"기본","0일","19일"],[false,"회사만",company+"일",19-company+"일"],[true,"연차 포함",extra+"일",days+"일"]]),
        extra>19?"합계를 19일 이하로 줄이세요.":"연간 출근은 "+(246-extra)+"일입니다.",
        "월별 출근일 비교",bars([["2월",18],["5월",18],["9월",days]],d=>d+"일"),
        "막대는 0일부터 가장 긴 막대의 일수까지 같은 비율입니다.","9월 19일에서 회사 휴무와 개인 연차를 차례로 뺍니다."];
    }
  },
  couple:{
    base:"매달 실제 쓰는 돈과 세후 입금액을 만 원 단위로 입력하세요. 배우자 연금이 이번 달부터 들어오면 남은 기간은 0개월입니다.",
    fields:[["월 생활비",0,2000,1,250,"만 원"],["먼저 받는 월 연금",0,1000,1,140,"만 원"],["배우자 월 연금",0,1000,1,80,"만 원"],["남은 기간",0,240,1,36,"개월"]],
    calc:([cost,first,second,months])=>{
      const before=Math.max(0,cost-first), balance=first+second-cost, after=Math.max(0,-balance);
      return [months+"개월간 필요액",formatMan(before*months),
        balance===0?"두 분이 받으면 생활비와 딱 맞습니다.":"두 분이 받으면 매달 "+formatMan(Math.abs(balance))+(balance>0?" 남습니다.":" 부족합니다."),
        "월별 비교 (만 원)",table(["시기","연금 합계","인출액"],[[false,"한 분",n(first),n(before)],[false,"두 분",n(first+second),n(after)]]),
        "배우자 연금이 시작된 뒤 1년간 꺼낼 돈은 "+formatMan(after*12)+"입니다.",
        "월 인출액",bars([["한 분",before],["두 분",after]],formatMan),
        "0원부터 두 금액 중 큰 값까지 같은 비율입니다. 남는 돈은 제외합니다.",
        "한 분만 받을 때의 월 부족액에 남은 개월 수를 곱합니다."];
    }
  },
  bridge:{
    base:"한 달에 쓰는 돈과 일해서 남는 돈을 만 원 단위로 적으세요. 퇴직 직후부터 일하고 계약이 끝나면 수입은 없다고 봅니다.",
    fields:[["월 생활비",0,2000,1,240,"만 원"],["월 세후 수입",0,2000,1,90,"만 원"],["일하는 기간",0,60,1,12,"개월"]],
    calc:([cost,income,months])=>{
      const years=[1,3,5];
      const need=(year:number)=>cost*12*year-Math.min(cost,income)*Math.min(months,year*12);
      return ["5년간 필요한 현금",formatMan(need(5)),"수입이 없을 때보다 "+formatMan(cost*60-need(5))+" 줄어듭니다.",
        "필요한 현금 (만 원)",table(["기간","무소득","입력 조건"],years.map(y=>[false,y+"년",n(cost*y*12),n(need(y))])),
        "일하는 달에 생활비를 넘는 수입은 따로 저축하지 않는 조건입니다.",
        "기간별 필요액",bars(years.map(y=>[y+"년",need(y)]),formatMan),
        "막대는 0원부터 시작합니다. 가장 긴 막대가 최대 필요액입니다.",
        "매달 생활비에서 그달의 수입을 빼고 부족한 금액만 합합니다."];
    }
  },
  winter:{
    base:"두 퇴직일은 본문과 같습니다. 각 석 달의 산입 임금과 두 시점에 공통인 하루 통상임금을 원 단위로 넣으세요.",
    fields:[["9~11월 합계",1,300000000,1,9100000,"원"],["10~12월 합계",1,300000000,1,9100000,"원"],["하루 통상임금",1,3000000,1,90000,"원"],["12월 1일 기준 재직일수",365,20000,1,3650,"일"]],
    calc:([a,b,f,d])=>{
      const x=Math.max(a/91,f)*30*d/365,y=Math.max(b/92,f)*30*(d+31)/365,z=Math.round(y-x)||0;
      return ["1월 퇴직금 변화",w(z),z===0?"원 단위 차이가 없습니다.":z>0?"1월이 더 많습니다.":"12월이 더 많습니다.",
      "하루 기준액 (원)",table(["퇴직일","평균임금","적용액"],[["12월",a/91],["1월",b/92]].map(([m,v])=>[false,String(m),n(+v),n(Math.max(f,+v))])),
      "통상임금과 평균임금 중 큰 금액을 적용합니다.","세전 퇴직금",bars([["12월",x],["1월",y]],w),"각 막대는 0원에서 시작하며 긴 쪽이 더 큰 금액입니다.","중간값을 반올림하지 않고 각 결과와 차액을 따로 원 단위로 반올림합니다."];
    }
  },
  raise:{
    base:"월 공제 증가액에는 새 공제 합계에서 예전 합계를 뺀 값을 입력하세요.",
    fields:[["인상 전 연봉",1,100000,0.01,4800,"만 원"],["인상률",0,100,0.01,5,"%"],["월 공제 증가액",0,5000000,1,40000,"원"]],
    calc:([a,r,d])=>{
      const gross=Math.round(a*100*r/12), net=gross-d;
      return ["월 입금액 변화",w(net),net<0?"추가 공제가 인상분보다 커서 입금액이 줄어요.":"매달 같은 금액을 받는 경우입니다.",
        "추가 공제에 따른 월 입금 변화",table(["공제 조건","추가 공제","입금 변화"],[["없음",0],["입력값",d],["1만 원 더",d+10000]].map(([l,v],i)=>[i===1,String(l),w(+v),w(gross-Number(v))])),
        "추가 공제가 1만 원 커지면 입금액은 1만 원 줄어요.","월 인상분과 추가 공제",bars([["세전 증가",gross],["추가 공제",d]],w),"두 막대의 차이가 월 입금 변화입니다.","세전 월 증가액을 원 단위로 반올림한 뒤 추가 공제를 뺍니다."];
    }
  },
  household: {
    base: "2027년 가구원 수와 비교할 기준 비율을 선택하세요.",
    fields: [
      ["가구원 수", 1, 7, 1, 4, "명"],
      ["기준 중위소득 비율", 30, 200, 1, 100, "%"],
    ],
    calc: ([k, r]) => {
      const amount = current[k - 1];
      return [
        k + "인 가구 기준 중위소득 " + r + "%",
        w((amount * r) / 100),
        "2027년 월 기준입니다. 소수점 이하는 반올림했습니다.",
        "가구별 기준 중위소득 100%",
        table(
          ["가구", "2026년", "2027년"],
          current.map((v, i) => [
            i + 1 === k,
            i + 1 + "인",
            w(previous[i]),
            w(v),
          ]),
        ),
        "지원 사업별 소득인정액 산정 방식은 별도로 확인하세요.",
        "선택한 비율의 연도별 비교",
        bars(
          [
            ["2026년", (previous[k - 1] * r) / 100],
            ["2027년", (amount * r) / 100],
          ],
          w,
        ),
        "가구원 수와 비율이 같은 경우의 월 기준액입니다.",
        "보건복지부가 발표한 연도별 가구원 수 기준 중위소득에 선택한 비율을 곱했습니다.",
      ];
    },
  },

  "2027-no-friday": {
    base: "토·일과 공휴일은 쉬고, 평일은 하루 단위로 연차를 씁니다.",
    fields: [["연차 한도", 0, 5, 1, 2, "일"]],
    calc: ([k]) => {
      const a = longest(k, true),
        b = longest(k, false);
      return [
        "금요일을 빼고 가장 길게 쉬는 기간",
        day(a.length),
        a.range + "에 쉬려면 신청할 연차는 " + a.leave + "입니다.",
        "2027년 연차 사용 요일별 최장 구간",
        table(
          ["조건", "휴식 기간", "연차 신청일"],
          [
            [true, "금요일 제외", a.range, a.leave],
            [false, "제한 없음", b.range, b.leave],
          ],
        ),
        "금요일 제외 시 최장 구간은 " +
          a.ties +
          "개, 제한이 없으면 " +
          b.ties +
          "개입니다. 동률이면 연차가 덜 드는 구간 중 가장 이른 날짜를 표시합니다.",
        "연속 휴식 일수",
        bars(
          [
            ["금요일 제외", a.length],
            ["제한 없음", b.length],
          ],
          day,
        ),
        "금요일에 연차를 못 쓰면 최장 휴식이 " +
          day(b.length - a.length) +
          " 줄어듭니다.",
        "2027년의 모든 시작일에서 연차 한도를 넘거나 출근해야 하는 날 직전까지 셉니다. 연도 밖 날짜, 회사 휴무와 추후 지정될 임시공휴일은 제외합니다.",
      ];
    },
  },
  "rent-break-even": {
    base: "두 집에 넣는 자기자금은 같고 보증금 차액만 전세대출로 충당한다고 가정합니다.",
    fields: [
      ["보증금 차액", 1000, 40000, 500, 15000, "만 원"],
      ["월세", 10, 200, 5, 60, "만 원"],
      ["연 대출금리", 0, 10, 0.1, 4, "%"],
      ["전세 추가비용 연간", 0, 100, 5, 30, "만 원"],
    ],
    calc: ([d, r, i, f]) => {
      const a = Math.round(d * i * 100) + f * 10000,
        b = r * 120000;
      return [
        "전세와 월세 비용이 같아지는 연 금리",
        Number((((12 * r - f) * 100) / d).toFixed(3)) + "%",
        Math.abs(a - b) < 0.01
          ? "두 비용이 같습니다."
          : (a < b ? "전세" : "월세") +
            "가 1년에 " +
            w(Math.abs(a - b)) +
            " 저렴합니다.",
        "같은 자기자금으로 2년 살 때",
        table(
          ["계약", "월평균", "2년 비용"],
          [
            [a <= b, "전세", w(a / 12), man(a * 2)],
            [b <= a, "월세", w(b / 12), man(b * 2)],
          ],
        ),
        "금리가 0.5%p 오르면 월 이자가 " + w((d * 50) / 12) + " 늘어납니다.",
        "연간 주거 비용",
        bars(
          [
            ["이자와 부대비용", a],
            ["월세 합계", b],
          ],
          man,
        ),
        "연간 추가비용에는 보증료 등 전세에서 더 드는 금액만 넣으세요.",
        "(월세 × 12 − 전세 추가비용) ÷ 대출액 × 100입니다. 원금은 유지하며 세금, 보증금 회수 위험, 관리비 차이는 제외합니다.",
      ];
    },
  },
  "savings-pause": {
    base: "이미 모은 돈의 만기 예상액을 뺀 나머지 목표액을 입력하세요. 지금부터 저축을 쉽니다.",
    fields: [
      ["남은 목표액", 100, 10000, 100, 1200, "만 원"],
      ["남은 기간", 6, 60, 1, 12, "개월"],
      ["쉬는 기간", 1, 5, 1, 3, "개월"],
      ["세후 연 이율", 0, 8, 0.1, 0, "%"],
    ],
    calc: ([g, m, h, r]) => {
      const a = deposit(g * 1e4, m, r),
        b = deposit(g * 1e4, m - h, r);
      return [
        "복귀 후 매달 더 모을 돈",
        w(b - a),
        month(m - h) +
          " 동안 매달 " +
          w(b) +
          "씩 모으면 기한을 지킬 수 있습니다.",
        "목표일을 유지할 때와 미룰 때",
        table(
          ["방법", "납입 횟수", "월 저축액"],
          [
            [false, "그대로", m + "회", w(a)],
            [true, "기한 유지", m - h + "회", w(b)],
            [false, "기한 연장", m + "회", w(a)],
          ],
        ),
        "기한 연장안은 복귀일부터 " + month(m) + "을 다시 잡습니다.",
        "월 예산 비교",
        bars(
          [
            ["쉬기 전", a],
            ["복귀 후", b],
          ],
          w,
        ),
        "월 납입 부담이 " + n((b / a - 1) * 100, 1) + "% 늘어납니다.",
        "매월 말 납입, 연 이율을 12로 나눈 월복리입니다. 목표액을 각 납입금의 만기 가치 배수 합으로 나눠 원 단위 올림합니다.",
      ];
    },
  },
  "order-fees": {
    base: "건당 요금제는 건당 정액이 붙고 정률제는 매출 비례 수수료만 내는 조건입니다.",
    fields: [
      ["월 매출", 100, 5000, 50, 1000, "만 원"],
      ["월 주문", 1, 1000, 1, 500, "건"],
      ["건당 요금제 기본 요율", 0, 3, 0.1, 2, "%"],
      ["건당 추가 비용", 50, 500, 10, 200, "원"],
      ["정률제 요율", 3.1, 8, 0.1, 3.5, "%"],
    ],
    calc: ([s, k, x, f, y]) => {
      const a = Math.round(s * 100 * x) + k * f,
        b = Math.round(s * 100 * y),
        diff = b - a + k * f;
      return [
        "건당 요금제가 처음 더 비싸지는 주문 수",
        n(Math.floor(diff / f) + 1) + "건",
        a === b
          ? "두 업체 비용이 같습니다."
          : n(k) +
            "건에서는 " +
            (a < b ? "건당 요금제가" : "정률제가") +
            " 매월 " +
            w(Math.abs(a - b)) +
            " 저렴합니다.",
        "주문당 비용을 더한 실질 수수료율",
        table(
          ["요금제", "월 수수료", "실질 요율"],
          [
            [a <= b, "건당 요금제", w(a), n(a / s / 100, 2) + "%"],
            [b <= a, "정률제", w(b), n(b / s / 100, 2) + "%"],
          ],
        ),
        "현재 객단가는 " +
          w((s * 1e4) / k) +
          "입니다. 객단가가 약 " +
          w((f * 100) / (y - x)) +
          "보다 낮아지면 건당 요금제가 불리합니다.",
        "한 달 총비용",
        bars(
          [
            ["건당 요금제", a],
            ["정률제", b],
          ],
          w,
        ),
        "매출이 일정하면 주문이 100건 늘 때 건당 요금제의 비용만 " +
          w(100 * f) +
          " 늘어납니다.",
        "월 매출 × 요율에 건당 비용 × 주문 수를 더합니다. 두 비례 비용의 차이를 건당 비용으로 나눈 몫에 1을 더합니다. 부가세, 취소, 최소 요금은 제외합니다.",
      ];
    },
  },
  "remote-work": {
    base: "주 1회 재택으로 아낀 시간과 실제 지출 감소액을 구분합니다.",
    fields: [
      ["연간 재택 주수", 1, 52, 1, 48, "주"],
      ["왕복 통근", 0, 240, 5, 90, "분"],
      ["하루 순절약액", 0, 30000, 500, 6000, "원"],
      ["내 시간당 가치", 0, 50000, 1000, 15000, "원"],
      ["연 실수령 증가", 0, 500, 5, 100, "만 원"],
    ],
    calc: ([k, m, c, v, g]) => {
      const cash = k * c,
        h = (k * m) / 60,
        total = cash + h * v,
        pay = g * 1e4;
      return [
        "재택으로 줄어드는 연간 지출",
        w(cash),
        "통근 " +
          Number(h.toFixed(2)) +
          "시간까지 환산하면 연 " +
          w(total) +
          "에 해당합니다.",
        "연 실수령 인상액과 비교",
        table(
          ["비교 기준", "재택 효과", "인상액 대비"],
          [
            [false, "현금만", w(cash), w(cash - pay)],
            [true, "시간 포함", w(total), w(total - pay)],
          ],
        ),
        h
          ? "시간을 포함한 재택 가치가 인상액 이상이 되려면 시간당 " +
            w(Math.max(0, (pay - cash) / h)) +
            " 이상이면 됩니다."
          : "통근 시간이 없어 현금만 비교합니다.",
        "1년 가치 비교",
        bars(
          [
            ["재택 순절약", cash],
            ["재택과 시간", total],
            ["인상액", pay],
          ],
          w,
        ),
        "시간 환산액은 통장에 들어오지 않습니다. 고정지출 예산에는 현금만 반영하세요.",
        "재택 일수 × (하루 순절약액 + 왕복 분 ÷ 60 × 시간당 가치)입니다. 순절약액은 줄어든 교통비와 식비에서 집에서 추가로 쓴 비용을 뺍니다.",
      ];
    },
  },
  "annual-prepayment": {
    base: "원리금균등 대출에서 월 납입액을 유지하고 12회차마다 원금을 추가로 갚습니다.",
    fields: [
      ["대출 원금", 1000, 60000, 1000, 30000, "만 원"],
      ["연 고정금리", 0, 8, 0.1, 4, "%"],
      ["약정 기간", 5, 40, 5, 30, "년"],
      ["매년 중도상환", 100, 2000, 100, 500, "만 원"],
    ],
    calc: ([p, r, t, e]) => {
      const a = mortgage(p * 1e4, t, r, 0),
        b = mortgage(p * 1e4, t, r, e * 1e4);
      return [
        "완납까지 줄어드는 기간",
        duration(a.months - b.months),
        "매월 " +
          w(a.payment) +
          "을 유지하면 총이자가 " +
          w(a.interest - b.interest) +
          " 줄어듭니다.",
        "중도상환 전후 총이자",
        table(
          ["방법", "완납 시점", "총이자"],
          [
            [false, "기존", duration(a.months), man(a.interest)],
            [true, "추가 상환", duration(b.months), man(b.interest)],
          ],
        ),
        "정기 납입 외에 갚은 원금은 총 " + w(b.paid) + "입니다.",
        "완납까지 걸리는 시간",
        bars(
          [
            ["기존", a.months],
            ["추가 상환", b.months],
          ],
          duration,
        ),
        "추가 상환 다음 달부터 줄어든 잔액에 이자가 붙습니다.",
        "월 이자는 직전 잔액 × 연 금리 ÷ 12입니다. 매달 약정액에서 이자를 뺀 만큼 원금을 줄이고 매년 마지막 납입 직후 남은 원금 한도에서 추가 상환합니다. 수수료와 일수 차이는 제외합니다.",
      ];
    },
  },
  "coupon-cap": {
    base: "같은 상품에 한 장만 쓸 수 있습니다. 할인율이 높은 쿠폰에만 한도가 있습니다.",
    fields: [
      ["상품 금액", 1, 500000, 1, 100000, "원"],
      ["한도 있는 쿠폰 할인율", 15, 40, 1, 20, "%"],
      ["최대 할인액", 1000, 30000, 500, 10000, "원"],
      ["무제한 쿠폰 할인율", 1, 14, 1, 12, "%"],
    ],
    calc: ([p, x, c, y]) => {
      // Compare in hundredths of a won so a boundary such as 83,334 is exact.
      const left = Math.min(p * x, c * 100),
        right = p * y,
        a = left / 100,
        b = right / 100;
      const exact = (hundredths: number) =>
        (hundredths / 100).toLocaleString("ko-KR", {
          maximumFractionDigits: 2,
        }) + "원";
      const truncated = Math.floor(a) - Math.floor(b);
      return [
        "한도 없는 쿠폰이 처음 더 유리해지는 상품가",
        w(Math.floor((c * 100) / y) + 1),
        left === right
          ? "두 쿠폰의 할인액이 같습니다."
          : w(p) +
            " 상품에 " +
            (left > right ? x : y) +
            "% 쿠폰을 쓰면 " +
            exact(Math.abs(left - right)) +
            " 더 아낍니다.",
        "원 미만까지 비교한 결제액",
        table(
          ["쿠폰", "할인액", "결제액"],
          [
            [
              left >= right,
              x + "% 한도 적용",
              exact(left),
              exact(100 * p - left),
            ],
            [
              right >= left,
              y + "% 무제한",
              exact(right),
              exact(100 * p - right),
            ],
          ],
        ),
        "할인액의 원 미만을 버리면 " +
          (truncated === 0
            ? "두 쿠폰의 결제액이 같습니다."
            : (truncated > 0 ? x : y) +
              "% 쿠폰이 " +
              w(Math.abs(truncated)) +
              " 유리합니다.") +
          " 이 방식에서는 " +
          w(Math.ceil(((c + 1) * 100) / y)) +
          "부터 무제한 쿠폰이 앞섭니다.",
        "쿠폰별 할인액",
        bars(
          [
            ["한도 적용", left],
            ["무제한", right],
          ],
          exact,
        ),
        "한도에 닿은 뒤에는 상품을 더 담아도 한도 있는 쿠폰의 할인액이 늘지 않습니다.",
        "한도 있는 쿠폰은 상품가 × 할인율과 한도 중 작은 값입니다. 무제한 쿠폰이 한도를 넘는 첫 정수 상품가를 구합니다. 원 미만을 버리면 한도보다 최소 1원 더 할인되는 첫 상품가를 구합니다. 최소 구매액과 배송비는 제외합니다.",
      ];
    },
  },
  "first-year-leave": {
    base: "매월 1일에 입사해 매달 개근하고 다음 달 1일에도 재직하는 경우입니다.",
    fields: [["입사월", 1, 12, 1, 7, "월"]],
    calc: ([m]) => {
      const a = 12 - m;
      return [
        "입사한 해 12월 말까지 발생",
        day(a),
        m === 12
          ? "첫 발생일은 다음 해 1월 1일입니다."
          : "첫 발생일은 " + (m + 1) + "월 1일입니다.",
        "1월부터 12월까지 입사월별 발생 일수",
        table(
          ["입사월", "그해 발생", "이듬해 추가분"],
          Array.from({ length: 12 }, (_, i) => [
            m === i + 1,
            i + 1 + "월",
            day(11 - i),
            day(i),
          ]),
        ),
        "이듬해 추가분은 첫 입사 기념일 전까지 월 단위로 발생하는 분량만 셉니다.",
        "입사 후 첫 11회 발생 시점",
        bars(
          [
            ["입사한 해", a],
            ["이듬해", 11 - a],
          ],
          day,
        ),
        "두 구간을 합치면 11일입니다. 이미 쓴 연차를 뺀 잔여일과는 다릅니다.",
        "입사월 다음 달부터 그해 12월까지 매월 1일을 셉니다. 1년 근속 이후의 연차와 회사의 회계연도 조정분은 제외합니다.",
      ];
    },
  },
  "100-million": {
    base: "현재 목돈과 월말 저축액에 같은 세후 이율을 적용합니다.",
    fields: [
      ["보유 자금", 0, 9000, 100, 0, "만 원"],
      ["원래 목표 기간", 2, 10, 1, 5, "년"],
      ["세후 연 이율", 0, 8, 0.1, 0, "%"],
    ],
    calc: ([p, t, r]) => {
      const need = (years: number) =>
        deposit(
          Math.max(0, 1e8 - p * 1e4 * (1 + r / 1200) ** (years * 12)),
          years * 12,
          r,
        );
      const a = need(t),
        b = need(t - 1);
      return [
        "1년 앞당기려면 매달 더 모을 금액",
        w(b - a),
        t - 1 + "년 동안 매달 " + w(b) + "을 모으는 계획입니다.",
        "1억 원까지 기간별 저축 계획",
        table(
          ["기간", "월 저축액", "새로 넣는 원금"],
          [t - 1, t, t + 1].map((y) => [
            y === t - 1,
            y + "년",
            w(need(y)),
            man(need(y) * 12 * y),
          ]),
        ),
        "목돈만으로 목표에 도달하면 필요한 월 저축액을 0원으로 표시합니다.",
        "월 저축액 비교",
        bars(
          [
            ["기존", a],
            ["1년 단축", b],
          ],
          w,
        ),
        "단축안은 연간 예산에서 " +
          w((b - a) * 12) +
          "을 추가로 확보해야 합니다.",
        "1억 원에서 목돈의 만기 가치를 빼고 남은 금액을 월말 납입금의 미래가치 계수로 나눕니다. 연 이율을 12로 나눈 월복리이며 월 납입액은 원 단위로 올립니다.",
      ];
    },
  },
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
          [...new Set([6, 12, 18, 24, 30, 36, m])]
            .sort((a, b) => a - b)
            .map((k) => [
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
