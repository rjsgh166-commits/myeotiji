import { formatMan } from "./money";
import { readable } from "./reading";
import css from "./visual.module.css";
type Bar = [string, number, string];
function Bars({ rows }: { rows: Bar[] }) {
  const max = Math.max(...rows.map((row) => row[1]));
  return rows.map(([label, value, text]) => (
    <div className={css.row} key={label}>
      <div>
        {label}
        <b>{readable(text)}</b>
      </div>
      <span aria-hidden="true">
        <i style={{ width: (value / max) * 100 + "%" }} />
      </span>
    </div>
  ));
}
function Calendar() {
  return (
    <>
      <div className={css.days}>
        {Array.from("월화수목금토일", (day) => (
          <b key={day}>{day}</b>
        ))}
        {Array.from({ length: 14 }, (_, i) => {
          const d = i + 6;
          const label =
            d === 13
              ? "연차"
              : d >= 14 && d <= 16
                ? "추석"
                : d === 17
                  ? "출근"
                  : i % 7 >= 5
                    ? "주말"
                    : "";
          return (
            <span key={d} data-kind={label}>
              {d}
              <small>{label}</small>
            </span>
          );
        })}
      </div>
    </>
  );
}
function Timeline({ leave = false }: { leave?: boolean }) {
  const labels = leave
    ? ["입사", "1일", "2일", "3일", "4일", "5일"]
    : Array.from({ length: 12 }, (_, i) => (i < 3 ? "휴식" : i - 2 + "회"));
  return (
    <div className={css.timeline}>
      {labels.map((label, i) => (
        <span key={i} data-off={leave ? i === 0 : i < 3}>
          {leave ? i + 7 + "월" : i + 1 + "월"}
          <b>{label}</b>
        </span>
      ))}
    </div>
  );
}
type Point = [number, number];
function Lines({
  a,
  b,
  names,
  format,
  mark,
  ticks,
  unit,
}: {
  a: Point[];
  b: Point[];
  names: [string, string];
  format: (v: number) => string;
  mark: number;
  ticks: number[];
  unit: string;
}) {
  const points = [...a, ...b];
  const min = Math.min(...points.map((p) => p[0])),
    max = Math.max(...points.map((p) => p[0]));
  const top = Math.max(...ticks);
  const label = (v: number) =>
    unit === "만 원" ? formatMan(v) : v.toLocaleString("ko-KR") + "원";
  const x = (v: number) => 78 + ((v - min) * 218) / (max - min),
    y = (v: number) => 144 - (122 * v) / top;
  const colors = ["#1753bd", "#087468"];
  return (
    <>
      <div className={css.key}>
        {names.map((name, i) => (
          <span style={{ color: colors[i] }} key={name}>
            {name}
          </span>
        ))}
      </div>
      <svg
        className={css.graph}
        viewBox="0 0 340 180"
        role="img"
        aria-label={names
          .map(
            (name, i) =>
              name +
              " " +
              [a, b][i].map(([t, v]) => format(t) + " " + label(v)).join(", "),
          )
          .join(". ")}
      >
        {ticks.map((v) => (
          <g key={v}>
            <path d={`M78 ${y(v)}H296`} stroke="#dce5ef" />
            <text x={71} y={y(v) + 4} textAnchor="end">
              {label(v)}
            </text>
          </g>
        ))}
        <path d={`M${x(mark)} 14V144`} stroke="#68809c" strokeDasharray="3 3" />
        {[a, b].map((list, i) => (
          <g key={i}>
            <polyline
              points={list.map(([t, v]) => x(t) + "," + y(v)).join(" ")}
              stroke={colors[i]}
              strokeWidth="3"
              strokeDasharray={i ? "7 4" : undefined}
              fill="none"
            />
            {list.map(([t, v]) => (
              <circle
                key={t}
                cx={x(t)}
                cy={y(v)}
                r="3.6"
                stroke={colors[i]}
                strokeWidth={2}
                fill="white"
              />
            ))}
          </g>
        ))}
        {[min, mark, max].map((v) => (
          <text
            key={v}
            x={x(v)}
            y="166"
            textAnchor="middle"
            fontWeight={v === mark ? 800 : 500}
          >
            {format(v)}
          </text>
        ))}
      </svg>
    </>
  );
}
function Graphic({ slug }: { slug: string }) {
  switch (slug) {
    case "lunar-saturday":
      return <div style={{color:"#102c50",fontSize:17}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(8,1fr)",textAlign:"center"}}>
          {Array.from("토일월화수목금토",(w,i)=><div key={i} style={{background:i===0||i===7?"#cee5ff":"white",boxShadow:i===6?"inset 0 0 0 2px #102c50":"none",padding:"6px 0"}}>{w}<br/><b>{10+i}</b></div>)}
        </div>
        <div style={{marginTop:12,fontWeight:700}}>← 10일 식사 · 생신 6일 전</div>
        <div>16일 금요일 · 생신 당일</div>
        <div style={{textAlign:"right",fontWeight:700}}>17일 식사 · 1일 후 →</div>
      </div>;
    case "leave-or-pay":
      return <div style={{color:"#102c50",fontSize:17}}>
        {[["23일 수","출근"],["24일 목","출근"],["25~27일","휴일·주말"],["28일 월","마지막 출근"],["29일 화","연차 1일째"],["30일 수","연차 2일째"]].map(([day,label],i)=>
          <div key={day} style={{display:"flex",justifyContent:"space-between",padding:"7px 9px",marginTop:3,background:i>3?"#cfe6ff":i===2?"#eee":"#f1f7ff"}}>
            <span>{day}</span><b>{label}</b>
          </div>)}
      </div>;
    case "repay-or-deposit":
      return <div style={{color:"#112e52",fontSize:18}}>
        <strong>세로선 = 수수료 8만 원</strong>
        {[[3,36550],[6,73100],[7,85283],[12,146200]].map(([m,v])=>
          <div key={m} style={{marginTop:12}}>
            <div style={{display:"flex",justifyContent:"space-between"}}><b>{m}개월</b><span>{v.toLocaleString("ko-KR")}원</span></div>
            <div style={{height:18,background:"#e6edf6",position:"relative"}}>
              <div style={{background:v<80000?"#456694":"#087765",width:v/1600+"%",height:"100%"}}/>
              <span style={{position:"absolute",left:"50%",top:-2,bottom:-2,borderLeft:"3px solid #102340",boxShadow:"-1px 0 white"}}/>
            </div>
          </div>)}
        <div style={{display:"flex",justifyContent:"space-between",marginTop:7}}><span>0원</span><span>8만 원</span><span>16만 원</span></div>
      </div>;
    case "january-leave":
      return <div style={{fontSize:18,color:"#112e52"}}>
        {["입사일 기준 · 2일","회계연도 예시 · 9일"].map((label,k)=>
          <div key={label} style={{marginBottom:14}}>
            <b>{label}</b>
            <div style={{display:"grid",gridTemplateColumns:"repeat(9,1fr)",gap:2,marginTop:5}}>
              {Array.from({length:k?9:2},(_,i)=><span key={i} style={{textAlign:"center",background:i<2?"#d2e7ff":"#ffebbc",lineHeight:2}}>{i<2?"●":"+"}</span>)}
            </div>
          </div>)}
        <p>● 개근분 2일<br/>+ 비례분 7일</p>
      </div>;
    case "deposit-payday":
      return <div style={{fontSize:18,color:"#122f50"}}>
        {["매월 16만 9,200원","만기 한 번 219만 9,600원"].map((label,k)=><div key={label} style={{marginBottom:16}}>
          <b>{label}</b>
          <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:3,textAlign:"center",marginTop:6}}>
            {Array.from({length:12},(_,i)=>{const paid=!k||i===11;return <div key={i} style={{background:paid?"#cfe5ff":"#edf1f7"}} aria-label={(i+1)+"개월째 "+(paid?"입금":"없음")}>{i+1}<br/>{paid?"●":"—"}</div>})}
          </div>
        </div>)}
      </div>;
    case "workdays-2027":
      return <div style={{color:"#122f50",fontSize:18}}>
        {[[2,28,8,9],[5,31,3,5,13]].map(([month,end,...off])=>
          <div key={month} style={{marginBottom:14}}>
            <b>{month}월 · {18+off.length}일 − {off.length}일 = 18일</b>
            <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:3,textAlign:"center"}}>
              {["월","화","수","목","금"].map(day=><b key={day}>{day}</b>)}
              {Array.from({length:end},(_,i)=>i+1).filter(d=>(new Date(Date.UTC(2027,month-1,d)).getUTCDay()+6)%7<5).map(d=>
                <span key={d} aria-label={d+"일 "+(off.includes(d)?"휴일":"출근")} style={{background:off.includes(d)?"#ffe0b0":"#dbeafe",lineHeight:1.8}}>{off.includes(d)?"×":d}</span>)}
            </div>
          </div>)}
      </div>;
    case "couple-pension":
      return <div style={{fontSize:18,color:"#142f51"}}>
        <Bars rows={[["한 분만",110,"110만 원"],["배우자 80만 원",30,"30만 원"],["배우자 110만 원",0,"0원"],["배우자 140만 원",0,"0원"]]} />
        <div style={{display:"flex",justifyContent:"space-between"}}><span>0원</span><span>55만 원</span><span>110만 원</span></div>
      </div>;
    case "pension-gap":
      return <div style={{fontSize:18,color:"#142f51"}}>
        <Bars rows={[1,2,3,4,5].map(year => [year+"년 차",year===1?1800:2880,year===1?"1,800만 원":"2,880만 원"])} />
        <p>{readable("첫해 1,800만 원")}<br />{readable("이후 4년간 1억 1,520만 원")}</p>
      </div>;
    case "december-january-retirement":
      return <>{[9,10].map(m=><div key={m} style={{marginBlock:16}}>
      <b>{m===9?"12월 1일 퇴직 · 91일":"1월 1일 퇴직 · 92일"}</b>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:3,marginTop:6}}>
      {[9,10,11,12].map(x=><div key={x} style={{textAlign:"center",fontSize:17,background:x<m||x>m+2?"#fff":x===9||x===12?"#164574":"#dfedff",color:x===m-1||x===m+3||x===10||x===11?"#132f51":"white"}}>{x}월<br/>{x<m||x>m+2?"—":x%2?"30일":"31일"}</div>)}</div></div>)}</>;
    case "salary-raise-5":
      return <>{[2,4,6].map(d=><div key={d} style={{marginBlock:14}}>
        공제 {d}만 원 · <b>입금 증가 {20-d}만 원</b>
        <div aria-hidden="true" style={{display:"flex",gap:2,marginTop:5}}>
          {Array.from({length:10},(_,i)=><span key={i} style={{flex:1,height:18,background:i<d/2?"repeating-linear-gradient(135deg,#dbeafe 0 4px,#475569 4px 6px)":"#164e85"}}/>)}
        </div></div>)}</>;
    case "2027-no-friday":
      return <Calendar />;
    case "first-year-leave":
      return <Timeline leave />;
    case "savings-pause":
      return <Timeline />;
    case "rent-break-even":
      return (
        <Lines
          names={["전세 월비용", "월세"]}
          a={[
            [3, 40],
            [4.6, 60],
            [6, 77.5],
          ]}
          b={[
            [3, 60],
            [4.6, 60],
            [6, 60],
          ]}
          unit="만 원"
          format={(n) => n + "%"}
          ticks={[0, 20, 40, 60, 80]}
          mark={4.6}
        />
      );
    case "order-fees":
      return (
        <Lines
          names={["2% + 건당 200원", "3.5% 정률"]}
          a={[
            [100, 22],
            [750, 35],
            [1200, 44],
          ]}
          b={[
            [100, 35],
            [750, 35],
            [1200, 35],
          ]}
          unit="만 원"
          format={(n) => n.toLocaleString("ko-KR") + "건"}
          ticks={[0, 10, 20, 30, 40, 50]}
          mark={750}
        />
      );
    case "coupon-cap":
      return (
        <Lines
          names={["20% · 최대 1만 원", "12% · 한도 없음"]}
          a={[
            [0, 0],
            [5, 10000],
            [12, 10000],
          ]}
          b={[
            [0, 0],
            [12, 14400],
          ]}
          ticks={[0, 5000, 10000, 15000]}
          mark={10000 / 1200}
          unit="원"
          format={(n) =>
            n === 0 ? "0원" : n === 12 ? "12만 원" : "약 8.3만 원"
          }
        />
      );
    case "100-million":
      return (
        <Lines
          names={["4년 계획", "5년 계획"]}
          a={[
            [0, 0],
            [2, 5000],
            [4, 10000],
          ]}
          b={[
            [0, 0],
            [2, 4000],
            [4, 8000],
            [5, 10000],
          ]}
          ticks={[0, 2500, 5000, 7500, 10000]}
          mark={4}
          unit="만 원"
          format={(n) => n + "년"}
        />
      );
    case "annual-prepayment":
      return (
        <Bars
          rows={[
            ["추가 상환 없음", 360, "30년"],
            ["매년 300만 원", 274, "22년 10개월"],
            ["매년 500만 원", 238, "19년 10개월"],
          ]}
        />
      );
    case "remote-work":
      return (
        <Bars
          rows={[
            ["실제 지출 감소", 28.8, "28만 8천 원"],
            ["시간 가치만", 108, "108만 원"],
            ["두 효과의 합계", 136.8, "136만 8천 원"],
          ]}
        />
      );
    case "commute-pay":
      return (
        <Bars
          rows={[
            ["현재 주 5일", 5, "5시간"],
            ["이직 후 주 3일", 6, "6시간"],
            ["이직 후 주 4일", 8, "8시간"],
            ["이직 후 주 5일", 10, "10시간"],
          ]}
        />
      );
    case "loan-balance":
      return (
        <div className={css.split}>
          <b>남은 원금 차이 약 1,183만 원</b>
          <div aria-hidden="true">
            <i style={{ width: (1071 / 1183) * 100 + "%" }} />
          </div>
          <p>
            월 납입 차액의 합계 <b>약 1,071만 원</b>
          </p>
          <p>
            추가로 낸 이자 <b>약 112만 원</b>
          </p>
        </div>
      );
    case "bonus-interest":
      return (
        <Bars
          rows={[
            ["월 20만 원 납입", 916, "916원"],
            ["월 50만 원 납입", 2291, "2,291원"],
            ["월 100만 원 납입", 4582, "4,582원"],
          ]}
        />
      );
    case "2027":
      return (
        <Bars
          rows={[
            2736042, 4480645, 5718091, 6929885, 8063019, 9129201, 10152665,
          ].map((v, i) => [
            i + 1 + "인 가구",
            v,
            v.toLocaleString("ko-KR") + "원",
          ])}
        />
      );
    default:
      throw new Error("Missing article graphic: " + slug);
  }
}
export default function Visual({
  slug,
  title,
  note,
}: {
  slug: string;
  title: string;
  note: string;
}) {
  return (
    <figure className={css.visual}>
      <figcaption>{title}</figcaption>
      <Graphic slug={slug} />
      <p>{readable(note)}</p>
    </figure>
  );
}
