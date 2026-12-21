"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "01ABCDEF#$%&<>/\\=+*";

// สีจุด: ไล่ red → purple → blue ตามตำแหน่งของด่าน (คำนวณจาก theme ผ่าน color-mix)
function dotColor(i, n) {
  const t = n <= 1 ? 0 : i / (n - 1);
  if (t <= 0.5) {
    const k = Math.round(t * 200);
    return `color-mix(in srgb, var(--purple) ${k}%, var(--red))`;
  }
  const k = Math.round((t - 0.5) * 200);
  return `color-mix(in srgb, var(--blue) ${k}%, var(--purple))`;
}

// ชื่อขั้น Kill Chain ที่ "ถอดรหัส" จากตัวอักษรสุ่มเมื่อเส้นเลื่อนมาถึง
function Phase({ text, reached, motion }) {
  const [shown, setShown] = useState(text);
  const played = useRef(false);
  useEffect(() => {
    setShown(text);
    if (!reached || played.current || !motion) return;
    played.current = true;
    const total = 14;
    let f = 0;
    const id = setInterval(() => {
      f += 1;
      if (f >= total) {
        clearInterval(id);
        setShown(text);
        return;
      }
      const fixed = Math.floor((f / total) * text.length);
      setShown(
        text
          .split("")
          .map((ch, k) => (k < fixed || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join("")
      );
    }, 38);
    return () => clearInterval(id);
  }, [reached, text, motion]);
  return <span>{shown}</span>;
}

function statusOf(start, end, now) {
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  if (!start || !end || Number.isNaN(s) || Number.isNaN(e)) return "";
  if (now > e) return "done";
  if (now >= s) return "live";
  return "";
}

export default function Agenda({ stages, labels }) {
  const list = Array.isArray(stages) ? stages : [];
  const ref = useRef(null);
  const [reached, setReached] = useState(() => list.map(() => false));
  const [status, setStatus] = useState(() => list.map(() => ""));
  const [motion, setMotion] = useState(false);
  const key = list.map((s) => s.title).join("|");

  useEffect(() => {
    const now = Date.now();
    setStatus(list.map((s) => statusOf(s.start, s.end, now)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMotion(!reduce);
    const items = Array.from(root.querySelectorAll("[data-ag]"));
    if (reduce) {
      items.forEach((el) => {
        el.style.setProperty("--p", "1");
        el.classList.add("is-reached");
      });
      setReached(items.map(() => true));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const mark = window.innerHeight * 0.58;
      const next = [];
      let head = -1;
      items.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const dot = el.querySelector(".ag-dot");
        const dy = dot ? dot.getBoundingClientRect().top + dot.offsetHeight / 2 : r.top;
        const p = Math.min(1, Math.max(0, (mark - r.top) / Math.max(1, r.height)));
        el.style.setProperty("--p", p.toFixed(3));
        const hit = mark >= dy;
        el.classList.toggle("is-reached", hit);
        if (p > 0 && p < 1) head = i;
        next.push(hit);
      });
      items.forEach((el, i) => el.classList.toggle("is-head", i === head));
      setReached((prev) => (prev.length === next.length && prev.every((v, i) => v === next[i]) ? prev : next));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [key]);

  if (list.length === 0) return null;
  return (
    <ol className="agenda" ref={ref} style={{ "--n": list.length }}>
      {list.map((s, i) => {
        const st = status[i] || "";
        return (
          <li
            key={i}
            data-ag
            className={`ag-item${s.group ? " has-group" : ""}${i === 0 ? " is-first" : ""}${i === list.length - 1 ? " is-last" : ""}${st ? ` ag-${st}` : ""}`}
            style={{ "--c": dotColor(i, list.length) }}
          >
            {s.group ? <div className="ag-group disp">{s.group}</div> : null}
            <div className="ag-date disp">{s.date}</div>
            <div className="ag-rail" aria-hidden="true">
              <span className="ag-seg">
                <span className="ag-fill" />
                <span className="ag-packet" />
              </span>
              <span className={`ag-dot${i === list.length - 1 && list.length > 1 ? " ag-dot--end" : ""}`} />
            </div>
            <div className="ag-body">
              {s.kicker ? (
                <div className="ag-kicker disp">
                  <span>{s.kicker}</span>
                  <span className="ag-sep" aria-hidden="true">/</span>
                  <Phase text={s.phase} reached={!!reached[i]} motion={motion} />
                  {st ? <span className={`ag-badge ag-badge--${st}`}>{st === "live" ? `● ${labels.live}` : `✓ ${labels.done}`}</span> : null}
                </div>
              ) : (
                <div className="ag-kicker disp">
                  {st ? <span className={`ag-badge ag-badge--${st}`}>{st === "live" ? `● ${labels.live}` : `✓ ${labels.done}`}</span> : null}
                </div>
              )}
              <h3 className="disp ag-title">{s.title}</h3>
              {s.date ? <div className="ag-date ag-date--m disp">{s.date}</div> : null}
              {s.text ? <p className="ag-text">{s.text}</p> : null}
              {s.place ? <p className="ag-place">{s.place}</p> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
