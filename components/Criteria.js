"use client";

import { useEffect, useRef, useState } from "react";
import { criteria } from "@/content";
import { str } from "@/lib/safe";
import Lines from "./Lines";
import SectionHead from "./SectionHead";

// รอบเลขคู่ = โทนม่วง, รอบเลขคี่ = โทนน้ำเงิน; ช่องที่น้ำหนักมากจะเข้มกว่า
function rowsOf(round) {
  return (Array.isArray(round?.rows) ? round.rows : []).filter(
    (r) => r && typeof r.pct === "number" && r.pct > 0
  );
}

export default function Criteria({ num, label }) {
  const rounds = (Array.isArray(criteria?.rounds) ? criteria.rounds : []).filter((r) => rowsOf(r).length > 0);
  const [idx, setIdx] = useState(0);
  const [seen, setSeen] = useState(false);
  const barRef = useRef(null);
  const tabRefs = useRef([]);

  useEffect(() => {
    const el = barRef.current;
    if (!el || !("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rounds.length]);

  if (rounds.length === 0) return null;

  const cur = Math.min(idx, rounds.length - 1);
  const round = rounds[cur];
  const rows = rowsOf(round);
  const total = rows.reduce((a, r) => a + r.pct, 0);
  const max = Math.max(...rows.map((r) => r.pct));
  const min = Math.min(...rows.map((r) => r.pct));
  const top = rows.find((r) => r.pct === max);
  const summary = str(criteria?.summary)
    .replace("{round}", str(round.title))
    .replace("{label}", str(top.label))
    .replace("{pct}", String(top.pct));

  const go = (n) => {
    const next = (n + rounds.length) % rounds.length;
    setIdx(next);
    tabRefs.current[next]?.focus();
  };
  const onKey = (e) => {
    if (e.key === "ArrowRight") go(cur + 1);
    else if (e.key === "ArrowLeft") go(cur - 1);
  };

  return (
    <section id="criteria" className="wrap section">
      <SectionHead num={num} label={label} />
      {criteria?.heading ? (
        <h2 className="disp h2" data-reveal>
          <Lines text={criteria.heading} />
        </h2>
      ) : null}
      {criteria?.intro ? (
        <p className="criteria__intro" data-reveal style={{ "--i": 1 }}>
          {str(criteria.intro)}
        </p>
      ) : null}

      <div className="tabs" role="tablist" aria-label="รอบการตัดสิน" onKeyDown={onKey}>
        {rounds.map((r, i) => (
          <button
            key={i}
            ref={(el) => (tabRefs.current[i] = el)}
            role="tab"
            id={`tab-${i}`}
            aria-selected={cur === i}
            aria-controls="criteria-panel"
            tabIndex={cur === i ? 0 : -1}
            className="tabs__btn disp"
            onClick={() => setIdx(i)}
          >
            {str(r.title)}
          </button>
        ))}
        <span className="tabs__total">รวม {total}%</span>
      </div>

      <div id="criteria-panel" role="tabpanel" aria-labelledby={`tab-${cur}`}>
        <div className={`bar ${cur % 2 === 0 ? "bar--violet" : "bar--blue"}`} ref={barRef}>
          {rows.map((r, i) => {
            const norm = max === min ? 0.5 : (r.pct - min) / (max - min);
            const dark = Math.round(8 + 92 * norm);
            return (
              <div
                key={i}
                className="seg"
                style={{
                  flexGrow: seen ? r.pct : 0,
                  background: `color-mix(in srgb, var(--seg-dark) ${dark}%, var(--seg-light))`,
                }}
              >
                <div key={`${cur}-${i}`} className="seg__in">
                  <span className="disp seg__pct">
                    {r.pct}
                    <small>%</small>
                  </span>
                  <span className="disp seg__label">{str(r.label)}</span>
                </div>
              </div>
            );
          })}
        </div>
        {summary ? (
          <p className="criteria__note" aria-live="polite">
            {summary}
          </p>
        ) : null}
      </div>
    </section>
  );
}
