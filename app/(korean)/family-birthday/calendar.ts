import KoreanLunarCalendar from "korean-lunar-calendar";

export type CalendarKind = "solar" | "regular" | "leap";
export type Day = { time: number; text: string } | { error: string };
export const dayMs = 86400000;

function solar(y:number, m:number, d:number):Day {
  const time = Date.UTC(y,m-1,d);
  const date = new Date(time);
  if (date.getUTCMonth() !== m-1 || date.getUTCDate() !== d)
    return {error:y+"년 "+m+"월 "+d+"일은 없는 날짜입니다."};
  return {time, text:y+"년 "+m+"월 "+d+"일 ("+"일월화수목금토"[date.getUTCDay()]+")"};
}

export function convert(y:number,m:number,d:number,kind:CalendarKind):Day {
  if (kind==="solar") return solar(y,m,d);
  if (y*10000+m*100+d > 20501118) return {error:"음력 "+y+"년 · 변환 범위 밖"};
  const leap=kind==="leap";
  const c=new KoreanLunarCalendar();
  // Some library versions silently substitute the ordinary month. Verify the round trip.
  const valid=(day:number)=>{
    if(!c.setLunarDate(y,m,day,leap)) return false;
    const a=c.getLunarCalendar();
    return a.year===y && a.month===m && a.day===day && Boolean(a.intercalation)===leap;
  };
  if (leap && !valid(1)) return {error:y+"년에는 윤"+m+"월이 없습니다."};
  if (!valid(d)) return {error:"음력 "+y+"년 "+(leap?"윤":"")+m+"월 "+d+"일은 없는 날짜입니다."};
  const a=c.getSolarCalendar();
  return solar(a.year,a.month,a.day);
}

export function anniversary(year:number,m:number,d:number,kind:CalendarKind,fallback:boolean):Day {
  if(kind==="leap" && fallback && year<=2050 && "error" in convert(year,m,1,"leap")){
    const a=convert(year,m,d,"regular");
    return "time" in a ? {...a,text:a.text+" · 평달 적용"} : a;
  }
  return convert(year,m,d,kind);
}

export function countdown(time:number,today:number) {
  const n=(time-today)/dayMs;
  return n===0?"오늘":n>0?"D-"+n.toLocaleString("ko-KR"):Math.abs(n).toLocaleString("ko-KR")+"일 전";
}
