"use client";
import { useState } from "react";
import { models } from "./models";
import css from "./insights.module.css";
export default function Scenario({ id }: { id: string }) {
  const model = models[id];
  const defaults = model.fields.map((f) => f[4]);
  const [values, set] = useState(defaults);
  const [key, v, summary, title, table, note, heading, bars, desc, method] =
    model.calc(values);
  return (
    <>
      <div className={css.answer} aria-live="polite">
        {key}
        <strong>{v}</strong>
        {summary}
      </div>
      <section>
        <div className={css.line}>
          <h2>내 조건으로 비교하기</h2>
          <button onClick={() => set(defaults)}>초기화</button>
        </div>
        <p>{model.base}</p>
        <div className={css.fields}>
          {model.fields.map(([name, min, max, step, , unit], index) => {
            const text = values[index].toLocaleString("ko-KR") + unit;
            return (
              <label key={name}>
                <span className={css.line}>
                  {name}
                  <output>{text}</output>
                </span>
                <input
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={values[index]}
                  aria-label={name}
                  aria-valuetext={text}
                  onChange={(e) =>
                    set(
                      values.map((x, i) =>
                        i === index ? Number(e.target.value) : x,
                      ),
                    )
                  }
                />
              </label>
            );
          })}
        </div>
      </section>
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
                    (100 * value) / Math.max(1, ...bars.map((b) => b.value)) +
                    "%",
                }}
              />
            </div>
          </div>
        ))}
        <p>{desc}</p>
      </section>
      <details>
        <summary>계산 방법과 적용 범위</summary>
        <p>{method}</p>
      </details>
    </>
  );
}
