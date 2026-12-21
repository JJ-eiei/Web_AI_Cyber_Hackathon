"use client";

import { useEffect, useState } from "react";

// ป้ายสถานะของแต่ละด่าน คำนวณจากเวลาจริงบนเครื่องผู้ชม (ไม่ใส่ start/end = ไม่แสดงอะไร)
export default function StageStatus({ start, end }) {
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!start || !end) return;
    const now = Date.now();
    const s = new Date(start).getTime();
    const e = new Date(end).getTime();
    if (Number.isNaN(s) || Number.isNaN(e)) return;
    if (now > e) setStatus("done");
    else if (now >= s) setStatus("live");
  }, [start, end]);

  if (!status) return null;
  return (
    <span className={`stage__status stage__status--${status}`}>
      {status === "done" ? "✓ ผ่านไปแล้ว" : "● กำลังดำเนินการ"}
    </span>
  );
}
