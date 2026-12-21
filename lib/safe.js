// ตัวช่วยให้คอมโพเนนต์ไม่พังเมื่อข้อมูลหายหรือผิดชนิด

export const arr = (x) => (Array.isArray(x) ? x.filter((i) => i && typeof i === "object") : []);
export const str = (x) => (typeof x === "string" ? x : x == null ? "" : String(x));
export const oneOf = (x, allowed, fallback) => (allowed.includes(x) ? x : fallback);

// "Red Team" -> "Red\nTeam"  (ถ้ามี \n อยู่แล้วใช้ตามนั้น)
export function breakName(name) {
  const s = str(name).trim();
  if (s.includes("\n")) return s;
  const i = s.indexOf(" ");
  return i === -1 ? s : `${s.slice(0, i)}\n${s.slice(i + 1)}`;
}

export const TONES = ["red", "blue", "purple", "lavender"];
export const toneAt = (tone, i) => oneOf(tone, TONES, TONES[i % TONES.length]);

// แปลง "ทั้งการ[ทดสอบ](red) และ..." เป็นชิ้นๆ พร้อมสี
export const CONCEPT_COLORS = { red: "var(--red)", blue: "var(--blue)", purple: "var(--purple)", lavender: "var(--lavender)" };
export function parseMarked(text) {
  const s = str(text);
  const out = [];
  const re = /\[([^\]]+)\]\((\w+)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ text: s.slice(last, m.index) });
    out.push({ text: m[1], color: CONCEPT_COLORS[m[2]] || null, name: m[2] });
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push({ text: s.slice(last) });
  return out;
}

// ข้อความที่มี **ตัวหนา** และ [ช่องรอยืนยัน] -> ชิ้นๆ ({text, bold} หรือ {text, ph})
// ใช้กับ content/brief.js และ content/faq.js
export function parseRich(text) {
  const s = str(text);
  const out = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]/g;
  let last = 0;
  let m;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ text: s.slice(last, m.index) });
    if (m[1] != null) out.push({ text: m[1], bold: true });
    else out.push({ text: `[${m[2]}]`, ph: true });
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push({ text: s.slice(last) });
  return out;
}
