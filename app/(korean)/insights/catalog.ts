import { additions } from "./additions";
export type Post = {
  slug: string;
  category: string;
  title: string;
  intro: string;
  date: string;
  art: "train" | "house" | "coin" | "calendar";
  links: [string, string][];
  model?: string;
  badge?: string;
  related?: string;
  sources?: [string, string][];
  sections?: { heading: string; paragraphs: string[] }[];
};
const entries: Post[] = [
  ...additions,
  {
    slug: "commute-pay",
    category: "직장",
    art: "train",
    title: "출근길이 길어져도 이직할 만한 월급은 얼마일까?",
    intro:
      "같은 주 40시간 근무라도 출근 횟수에 따라 하루에 남는 시간이 다릅니다. 현재 회사에서 일과 이동에 쓰는 시간당 금액을 기준으로 새 회사의 월 실수령액을 역산합니다.",
    links: [
      ["job-change", "이직 조건 상세 비교"],
      ["salary", "세전 연봉으로 실수령액 추정"],
    ],
    date: "2026-12-14",
    model: "commute-pay",
  },
  {
    slug: "loan-balance",
    category: "주거",
    art: "house",
    title: "30년과 40년 대출, 5년 뒤 이사하면 무엇이 달라질까?",
    intro:
      "월 상환액이 줄어든 만큼 이자가 절약되는지, 원금 상환이 뒤로 밀린 것인지 나눠 봅니다. 만기까지 살지 않을 때는 이사 시점의 잔액이 중요합니다.",
    links: [["loan", "상환 방식별 대출 계산"]],
    date: "2026-12-14",
    model: "loan-balance",
  },
  {
    slug: "bonus-interest",
    category: "저축",
    art: "coin",
    title: "적금 금리를 1%포인트 더 받으려고 매달 얼마까지 써도 될까?",
    intro:
      "우대금리 조건을 맞추느라 새로 생기는 지출을 추가 이자와 비교합니다. 매달 이미 쓰던 금액은 추가 비용에서 빼세요.",
    links: [
      ["savings-interest", "적금 만기 수령액 계산"],
      ["goal-savings", "목표 달성 시점 계산"],
    ],
    date: "2026-12-14",
    model: "bonus-interest",
  },
  {
    slug: "2027",
    category: "생활",
    art: "calendar",
    date: "2026-09-04",
    title: "2027 직장인 숫자 한눈에 보기",
    intro:
      "최저임금과 가구별 기준 중위소득 변화부터 연차 이틀로 만드는 황금연휴까지 비교합니다.",
    links: [
      ["hourly-monthly", "시급·월급 계산"],
      ["median-income", "기준 중위소득 계산"],
      ["holiday-tracker", "연휴 계획 세우기"],
    ],
  },
];
export const posts = entries.sort((a, b) => b.date.localeCompare(a.date));
