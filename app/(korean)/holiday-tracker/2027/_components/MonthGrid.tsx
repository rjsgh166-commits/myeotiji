export const events: readonly [number, number, number, string][] = [
  [1, 1, 1, "신정"],
  [2, 6, 8, "설날 연휴"],
  [2, 9, 9, "설날 대체공휴일"],
  [3, 1, 1, "삼일절"],
  [5, 1, 1, "노동절"],
  [5, 3, 3, "노동절 대체공휴일"],
  [5, 5, 5, "어린이날"],
  [5, 13, 13, "부처님오신날"],
  [6, 6, 6, "현충일"],
  [7, 17, 17, "제헌절"],
  [7, 19, 19, "제헌절 대체공휴일"],
  [8, 15, 15, "광복절"],
  [8, 16, 16, "광복절 대체공휴일"],
  [9, 14, 16, "추석 연휴"],
  [10, 3, 3, "개천절"],
  [10, 4, 4, "개천절 대체공휴일"],
  [10, 9, 9, "한글날"],
  [10, 11, 11, "한글날 대체공휴일"],
  [12, 25, 25, "성탄절"],
  [12, 27, 27, "성탄절 대체공휴일"],
];
const weekdays = "일월화수목금토";
function dateLabel(month: number, day: number) {
  return `${month}/${day}(${weekdays[new Date(Date.UTC(2027, month - 1, day)).getUTCDay()]})`;
}
export const holidays = events.map(([month, start, end, name]) => [
  dateLabel(month, start) + (start === end ? "" : "~" + dateLabel(month, end)), name,
]);

export function MonthGrid({ month }: { month: number }) {
  const first = new Date(Date.UTC(2027, month - 1, 1)).getUTCDay();
  const count = new Date(Date.UTC(2027, month, 0)).getUTCDate();
  const list = events.filter(([m]) => m === month);
  return (
    <>
      <div className="grid grid-cols-7 text-center text-sm leading-8">
        {[...weekdays].map(day => <span key={day} className="font-bold">{day}</span>)}
        {Array.from({ length: count }, (_, j) => {
          const day = j + 1;
          const event = list.find(([, start, end]) => start <= day && day <= end);
          const weekDay = (first + j) % 7;
          return <span key={day} style={j === 0 ? { gridColumnStart: first + 1 } : undefined}
            className={event ? "rounded-lg bg-rose-100 font-bold text-rose-800" : weekDay === 0 ? "text-rose-700" : weekDay === 6 ? "text-blue-700" : ""}>
            {day}
          </span>;
        })}
      </div>
      {list.map(([, start, end, name]) => <p className="mt-2 text-sm" key={name}>{start}{end !== start && "–" + end}일 · {name}</p>)}
    </>
  );
}

const calendarMonths: Record<string, number> = { seollal: 2, may: 5, chuseok: 9, october: 10 };
export function GuideCalendar({ slug }: { slug: string }) {
  const month = calendarMonths[slug];
  if (!month) return null;
  return (
    <section className="mt-6 grid items-start gap-4 rounded-3xl border border-slate-200 bg-white p-5 sm:grid-cols-2 sm:p-7">
      <div>
        <h2 className="text-xl font-bold">{`2027년 ${month}월 달력`}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">붉은 배경은 공휴일과 대체공휴일이에요. 주말과 이어서 쉴 수 있는 날을 확인하세요.</p>
        <a href="#plans" className="inline-block py-3 text-sm font-bold text-blue-800">{month}월 연차 신청일과 휴가 기간 비교 ↓</a>
      </div>
      <div className="min-w-0"><MonthGrid month={month} /></div>
    </section>
  );
}
