import { Fragment } from "react";
import { parseRich } from "@/lib/safe";

// แสดงข้อความที่มี **ตัวหนา** และ [ช่องรอยืนยัน]
export default function Rich({ text }) {
  return parseRich(text).map((p, i) => {
    if (p.bold) return <strong key={i} className="disp rich-b">{p.text}</strong>;
    if (p.ph) return <span key={i} className="ph">{p.text}</span>;
    return <Fragment key={i}>{p.text}</Fragment>;
  });
}
