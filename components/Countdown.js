"use client";

import { useEffect, useState } from "react";

const pad = (n) => String(n).padStart(2, "0");

// นับถอยหลังถึงเวลาปิดรับสมัคร ถ้าไม่ได้ตั้ง target (หรือรูปแบบผิด) จะแสดง --
export default function Countdown({ target, units, closedText }) {
  const [now, setNow] = useState(null);

  useEffect(() => {
    if (!target) return;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [target]);

  const end = target ? new Date(target).getTime() : NaN;
  const valid = now !== null && !Number.isNaN(end);
  const ms = valid ? Math.max(0, end - now) : null;

  if (valid && ms === 0) return <p className="count__closed disp">{closedText}</p>;

  const parts =
    ms === null
      ? ["--", "--", "--", "--"]
      : [
          Math.floor(ms / 86400000),
          Math.floor((ms % 86400000) / 3600000),
          Math.floor((ms % 3600000) / 60000),
          Math.floor((ms % 60000) / 1000),
        ].map((n, i) => (i === 0 ? String(n) : pad(n)));

  return (
    <div className="count" role="timer">
      {parts.map((p, i) => (
        <div key={i} className="count__cell">
          <div className="disp count__num">{p}</div>
          <div className="count__unit">{units[i]}</div>
        </div>
      ))}
    </div>
  );
}
