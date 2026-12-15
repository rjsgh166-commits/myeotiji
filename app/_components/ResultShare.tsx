import ResultActionBar, { type ActionImageLine } from "./ResultActionBar";

export default function ResultShare({ path, title, lines }: {
  path: string; title: string; lines: ActionImageLine[];
}) {
  return (
    <section data-result-share="" aria-label="계산 결과 공유" className="my-5 rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="font-bold text-slate-900">계산 결과 공유</h2>
      <p className="mt-1 text-sm leading-6 text-slate-600">
        {lines.map(line => line.label).join(" · ")} 항목을 공유합니다. 링크는 기본 계산기로 열려요.
      </p>
      <ResultActionBar calculatorPath={path} shareTitle={title}
        shareText={[title, ...lines.map(line => line.label + " " + line.value), "입력 조건에 따른 참고용 추정치입니다."].join("\n")}
        image={{ title, filename: "myeotiji-" + path.slice(1) + ".png",
          lines: lines.map((line, i) => ({ ...line, strong: i === 0 })),
          caption: "입력 조건에 따른 참고용 추정치입니다." }} />
    </section>
  );
}
