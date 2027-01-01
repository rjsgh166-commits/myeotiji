"use client";
import { useState, useId } from "react";
import { models } from "./models";
import css from "./insights.module.css";
export default function Scenario({ id }: { id: string }) {
  const model = models[id];
  const defaults = model.fields.map((f) => f[4]);
  const uid = useId();
  const [draft, setDraft] = useState(() =>
    defaults.map((v) => v.toLocaleString("ko-KR")),
  );
  const update = (index: number, text: string) =>
    setDraft((old) => old.map((d, i) => (i === index ? text : d)));
  const fields = model.fields.map(
    ([name, min, max, step, initial, unit], index) => {
      const precision = unit === "억 원" ? 4 : step < 1 ? 2 : 0;
      const text = draft[index].trim();
      const value = Number(text.replaceAll(",", ""));
      const valid =
        /^(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)(?:[.][0-9]*)?$/.test(text) &&
        (text.split(".")[1]?.length ?? 0) <= precision &&
        value >= min &&
        value <= max;
      return {
        name,
        min,
        max,
        unit,
        precision,
        valid,
        value: valid ? value : initial,
      };
    },
  );
  const values = fields.map((f) => f.value);
  const valid = fields.every((f) => f.valid);
  const [key, v, summary, title, table, note, heading, bars, desc, method] =
    model.calc(values);
  return (
    <>
      <section>
        <div className={css.line}>
          <h2>계산 조건</h2>
          <button
            type="button"
            onClick={() =>
              setDraft(defaults.map((v) => v.toLocaleString("ko-KR")))
            }
          >
            초기화
          </button>
        </div>
        <p>{model.base}</p>
        <div className={css.fields}>
          {fields.map(
            ({ name, min, max, unit, precision, valid, value }, i) => {
              const id = uid + "-" + i;
              return (
                <div key={name}>
                  <label htmlFor={id}>{name}</label>
                  <div className={css.amount}>
                    <input
                      id={id}
                      type="text"
                      inputMode={precision ? "decimal" : "numeric"}
                      autoComplete="off"
                      aria-describedby={id + "-hint"}
                      aria-invalid={!valid}
                      value={draft[i]}
                      onChange={(e) => update(i, e.currentTarget.value)}
                      onFocus={(e) => e.currentTarget.select()}
                      onBlur={() => {
                        if (valid)
                          update(
                            i,
                            value.toLocaleString("ko-KR", {
                              maximumFractionDigits: precision,
                            }),
                          );
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") e.currentTarget.blur();
                      }}
                    />
                    <span>{unit}</span>
                  </div>
                  <div
                    className={css.hint}
                    id={id + "-hint"}
                    data-error={!valid}
                  >
                    {min.toLocaleString("ko-KR")}~{max.toLocaleString("ko-KR")}
                    {unit} ·{" "}
                    {precision ? "소수 " + precision + "자리까지" : "정수"}
                    {!valid ? "로 입력하세요" : ""}
                  </div>
                  <input
                    type="range"
                    min={min}
                    max={max}
                    step={10 ** -precision}
                    value={value}
                    aria-label={name + " 슬라이더"}
                    aria-valuetext={value + unit}
                    onChange={(e) => update(i, e.currentTarget.value)}
                  />
                </div>
              );
            },
          )}
        </div>
      </section>
      {valid && id === "birthdaySaturday" && new Date(Date.UTC(values[0],values[1]-1,values[2])).getUTCMonth()!==values[1]-1 ? (
        <p role="status">해당 월에 없는 날짜입니다. 양력 일자를 확인해 주세요.</p>
      ) : valid && id === "workdays" && values[0]+values[1]>19 ? (
        <p role="status">9월 휴무와 연차 합계는 최대 19일입니다. 중복 날짜를 빼 주세요.</p>
      ) : !valid ? (
        <p role="status">
          표시된 입력 범위를 확인해 주세요. 올바른 값을 입력하면 결과가 다시
          표시됩니다.
        </p>
      ) : (
        <>
          <div className={css.answer} aria-live="polite">
            {key}
            <strong>{v}</strong>
            {summary}
          </div>
          <section>
            <h2>{title}</h2>
            <table>
              <thead>
                <tr>
                  {table.heads.map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map(([on, ...row]) => (
                  <tr key={row[0]} className={on ? css.on : undefined}>
                    {row.map((cell, index) => (
                      <td key={index}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={css.note}>{note}</p>
          </section>
          <section>
            <h2>{heading}</h2>
            {bars.map(({ label, text, value }) => (
              <div key={label}>
                <div className={css.line}>
                  {label}
                  <b>{text}</b>
                </div>
                <div className={css.bar}>
                  <div
                    style={{
                      width:
                        (100 * value) /
                          (id==="birthdaySaturday"?6:Math.max(1, ...bars.map((b) => b.value))) +
                        "%",
                    }}
                  />
                </div>
              </div>
            ))}
            {id==="birthdaySaturday" && <div style={{display:"flex",justifyContent:"space-between"}}>{[0,1,2,3,4,5,6].map(n=><span key={n}>{n}</span>)}</div>}
            <p>{desc}</p>
          </section>
          <details>
            <summary>계산 방법과 적용 범위</summary>
            <p>{method}</p>
          </details>
        </>
      )}
    </>
  );
}
