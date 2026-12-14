"use client";
import Link from "next/link";
import { useState } from "react";
import type { Post } from "./catalog";
import css from "./insights.module.css";
function Cover({ art, badge }: Pick<Post, "art" | "badge">) {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" className={css.cover}>
      {art === "train" ? (
        <>
          <rect width="320" height="200" fill="#c4e2ff" />
          <circle cx="244" cy="55" r="36" fill="#fff1ac" />
          <path
            fill="#8fbef2"
            d="M0 165V72h32v24h20V49h28v79h41V71h18v39h28v-28h28v60h72V95h24v-30h29v120H0"
          />
          <path d="M0 152H320V200H0" fill="#305aa7" />
          <path
            d="M20 200L125 157H169L102 200M207 200L186 157H212L306 200"
            fill="#112c62"
          />
          <path
            d="M0 62L320 8M35 0V145M290 0V140"
            stroke="#547ead"
            strokeWidth="2"
          />
          <g transform="translate(92 18)">
            <rect
              x="10"
              y="16"
              width="116"
              height="145"
              rx="26"
              fill="#142c57"
            />
            <rect width="136" y="143" height="12" rx="5" fill="#142c57" />
            <rect width="136" y="15" height="130" rx="22" fill="white" />
            <rect x="9" y="25" width="118" height="77" rx="14" fill="#133970" />
            <rect x="48" y="31" width="40" height="7" rx="3" fill="#ffce58" />
            <path fill="#5da9ed" d="M18 46H64V91H18ZM72 46H118V91H72Z" />
            <path
              d="M24 91L54 46M77 91L107 46"
              stroke="white"
              opacity=".3"
              strokeWidth="10"
            />
            <path fill="#2665ed" d="M0 110H136V125H0Z" />
            {[21, 115].map((x) => (
              <circle
                key={x}
                cx={x}
                cy="117"
                r="8"
                fill="#ffdc74"
                stroke="#142c57"
                strokeWidth="3"
              />
            ))}
          </g>
        </>
      ) : (
        <>
          <rect
            width="320"
            height="200"
            fill={
              art === "coin"
                ? "#ffedc4"
                : art === "house"
                  ? "#cef2e7"
                  : "#e6dfff"
            }
          />
          {art === "house" ? (
            <>
              <path fill="#fff" d="M77 98L160 29L243 98V172H77Z" />
              <path
                d="M55 112L160 25L265 112"
                stroke="#167966"
                strokeWidth="18"
                fill="none"
              />
              <path
                d="M108 172V109H149V172M176 108H216V140H176"
                fill="#28b296"
              />
            </>
          ) : art === "coin" ? (
            <>
              {[0, 1, 2].map((i) => (
                <g key={i}>
                  <rect
                    x={54 + i * 48}
                    y={123 - i * 24}
                    width="68"
                    height={42 + i * 24}
                    fill="#dd8c18"
                    rx="10"
                  />
                  <ellipse
                    cx={88 + i * 48}
                    cy={123 - i * 24}
                    rx="34"
                    ry="10"
                    fill="#ffcf46"
                  />
                </g>
              ))}
              <circle
                cx="209"
                cy="82"
                r="53"
                fill="#ffc335"
                stroke="#fff"
                strokeWidth="7"
              />
              <text
                x="209"
                y="101"
                textAnchor="middle"
                fontWeight="900"
                fontSize="54"
                fill="#87440a"
              >
                %
              </text>
            </>
          ) : (
            <>
              <rect
                x="70"
                y="34"
                width="180"
                height="138"
                rx="16"
                fill="white"
              />
              <rect
                x="70"
                y="34"
                width="180"
                height="39"
                rx="10"
                fill="#7452d3"
              />
              <text
                x="160"
                y="140"
                textAnchor="middle"
                fontWeight="900"
                fontSize="52"
                fill="#4930a3"
              >
                2027
              </text>
            </>
          )}
        </>
      )}
      {badge && (
        <g>
          <rect x="14" y="14" width="132" height="32" rx="9" fill="#ffffff" />
          <text
            x="80"
            y="35"
            textAnchor="middle"
            fill="#142640"
            fontSize="15"
            fontWeight="700"
          >
            {badge}
          </text>
        </g>
      )}
    </svg>
  );
}
export default function Feed({
  posts,
}: {
  posts: Pick<
    Post,
    "slug" | "title" | "answer" | "date" | "art" | "badge" | "category"
  >[];
}) {
  const [filter, setFilter] = useState("전체");
  const categories = ["전체", ...new Set(posts.map((p) => p.category))];
  const visible = posts.filter(
    (p) => filter === "전체" || filter === p.category,
  );
  return (
    <>
      <div aria-label="글 주제" className={css.tabs}>
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={c === filter}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
        <span aria-live="polite">{visible.length}편</span>
      </div>
      <div className={css.feed}>
        {visible.map((p, i) => (
          <article key={p.slug} className={i === 0 ? css.lead : css.card}>
            <Link href={"/insights/" + p.slug}>
              <Cover art={p.art} badge={p.badge} />
              <div className={css.copy}>
                <small>
                  {i === 0 ? "최신 글 · " : ""}
                  {p.category}　
                  <time dateTime={p.date}>{p.date.replaceAll("-", ". ")}</time>
                </small>
                <h2>{p.title}</h2>
                <p>{p.answer}</p>
                <strong>분석 읽기 →</strong>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
