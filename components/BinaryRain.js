"use client";

import { useEffect, useRef } from "react";

// ฝนเลข 0/1 จางๆ เป็นพื้นหลัง: สีตามธีม, วิ่งช้า, หยุดเมื่อพ้นจอ, ภาพนิ่งเมื่อเปิดโหมดลดการเคลื่อนไหว
// color = ชื่อตัวแปรสีใน content/theme.js ที่จะใช้ เช่น "--lavender" / "--purple"
export default function BinaryRain({ color = "--lavender" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const CELL_X = 38; // ระยะห่างคอลัมน์
    const CELL_Y = 20; // ความสูงตัวอักษร
    let w = 0, h = 0, cols = [], paint = "#b39dff";
    let raf = 0, last = 0, visible = true;

    const rnd = (a, b) => a + Math.random() * (b - a);
    const bit = () => (Math.random() < 0.5 ? "0" : "1");

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const v = getComputedStyle(canvas).getPropertyValue(color).trim();
      if (v) paint = v;
      const n = Math.ceil(w / CELL_X);
      cols = [];
      for (let i = 0; i < n; i++) {
        if (Math.random() > 0.62) continue; // คอลัมน์ห่างๆ ไม่แน่น
        const len = Math.round(rnd(8, 18));
        cols.push({
          x: i * CELL_X + CELL_X / 2,
          y: rnd(-h * 0.2, h * 1.3), // ตำแหน่งหัวคอลัมน์
          v: rnd(14, 32), // px ต่อวินาที (ช้า)
          len,
          chars: Array.from({ length: len }, bit),
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = '500 14px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = "center";
      ctx.fillStyle = paint;
      for (const c of cols) {
        for (let k = 0; k < c.len; k++) {
          const y = c.y - k * CELL_Y;
          if (y < -CELL_Y || y > h + CELL_Y) continue;
          ctx.globalAlpha = k === 0 ? 1 : Math.max(0, 1 - k / c.len) * 0.75;
          ctx.fillText(c.chars[k], c.x, y);
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const dt = Math.min(0.1, (t - last) / 1000);
      if (dt < 1 / 30) return; // ~30fps พอ ประหยัดเครื่อง
      last = t;
      for (const c of cols) {
        c.y += c.v * dt;
        if (c.y - c.len * CELL_Y > h) {
          c.y = rnd(-h * 0.5, 0);
          c.v = rnd(14, 32);
        }
        if (Math.random() < dt * 2) c.chars[Math.floor(Math.random() * c.len)] = bit();
      }
      draw();
    };

    build();
    draw();
    const onResize = () => { build(); draw(); };
    window.addEventListener("resize", onResize);

    let io;
    if (!reduce) {
      if ("IntersectionObserver" in window) {
        io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: "100px" });
        io.observe(canvas);
      }
      raf = requestAnimationFrame(tick);
    }
    return () => {
      window.removeEventListener("resize", onResize);
      if (io) io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [color]);

  return <canvas ref={ref} className="rain" aria-hidden="true" />;
}
