// ตรวจเนื้อหาใน content/ แล้วเตือนเป็นภาษาไทยในหน้าต่างที่รัน npm run dev / npm run build
// ไม่ทำให้เว็บพัง — แค่บอกว่าควรแก้ตรงไหน
import fs from "node:fs";
import path from "node:path";
import * as c from "@/content";
import { parseMarked, TONES } from "@/lib/safe";

const SECTION_IDS = ["concept", "tracks", "brief", "timeline", "benefits", "criteria", "faq", "sponsors", "register"];
const SIZES = ["lg", "md", "sm"];
const PLACE_TONES = ["violet", "blue", "rose"];
const isObj = (x) => x && typeof x === "object" && !Array.isArray(x);
const blank = (x) => typeof x !== "string" || x.trim() === "";
const badDate = (x) => !blank(x) && Number.isNaN(new Date(x).getTime());

function fileMissing(p) {
  if (blank(p) || /^https?:\/\//.test(p)) return false;
  return !fs.existsSync(path.join(process.cwd(), "public", p));
}

export function collectWarnings() {
  const w = [];
  const add = (where, msg) => w.push(`${where}: ${msg}`);

  // site / sections
  if (fileMissing(c.site?.logo)) add("content/site.js", `ไม่พบไฟล์โลโก้ public${c.site.logo}`);
  if (!Array.isArray(c.sections)) add("content/site.js", "sections ต้องเป็นรายการ [ ... ]");
  else {
    const seen = new Set();
    c.sections.forEach((s, i) => {
      if (!isObj(s) || !SECTION_IDS.includes(s.id))
        return add("content/site.js", `sections บรรทัดที่ ${i + 1}: id "${s?.id}" ใช้ไม่ได้ (ใช้ได้: ${SECTION_IDS.join(", ")})`);
      if (seen.has(s.id)) add("content/site.js", `sections มี id "${s.id}" ซ้ำ`);
      seen.add(s.id);
    });
  }

  // concept
  parseMarked(c.concept?.text).forEach((p) => {
    if (p.name && !p.color) add("content/concept.js", `สี "${p.name}" ไม่มีในระบบ (ใช้ red / blue / purple) คำว่า "${p.text}" จะไม่มีสี`);
  });
  if (blank(c.concept?.text)) add("content/concept.js", "ยังไม่ได้ใส่ text");

  // tracks
  if (!Array.isArray(c.tracks)) add("content/tracks.js", "tracks ต้องเป็นรายการ [ ... ]");
  else
    c.tracks.forEach((t, i) => {
      const n = `tracks สายที่ ${i + 1}`;
      if (!isObj(t)) return add("content/tracks.js", `${n}: ต้องเป็นก้อน { ... }`);
      if (blank(t.name)) add("content/tracks.js", `${n}: ยังไม่ได้ใส่ name`);
      if (t.tone && !TONES.includes(t.tone)) add("content/tracks.js", `${n}: tone "${t.tone}" ใช้ไม่ได้ (ใช้ red / blue / purple) จะใช้สีอัตโนมัติแทน`);
      if (t.items != null && !Array.isArray(t.items)) add("content/tracks.js", `${n}: items ต้องเป็นรายการ ["...", "..."]`);
    });

  // timeline
  const stages = c.timeline?.stages;
  if (!Array.isArray(stages)) add("content/timeline.js", "stages ต้องเป็นรายการ [ ... ]");
  else
    stages.forEach((s, i) => {
      const n = `timeline ด่านที่ ${i + 1}`;
      if (!isObj(s)) return add("content/timeline.js", `${n}: ต้องเป็นก้อน { ... }`);
      if (blank(s.title)) add("content/timeline.js", `${n}: ยังไม่ได้ใส่ title`);
      if (blank(s.date)) add("content/timeline.js", `${n}: ยังไม่ได้ใส่ date`);
      if (s.tone && !TONES.includes(s.tone)) add("content/timeline.js", `${n}: tone "${s.tone}" ใช้ไม่ได้ จะใช้สีอัตโนมัติแทน`);
      if (badDate(s.start) || badDate(s.end)) add("content/timeline.js", `${n}: start/end ต้องเป็นรูปแบบ "2027-01-15T00:00:00+07:00"`);
    });

  // benefits
  if (c.benefits?.places != null && !Array.isArray(c.benefits.places)) add("content/benefits.js", "places ต้องเป็นรายการ [ ... ]");
  (Array.isArray(c.benefits?.places) ? c.benefits.places : []).forEach((p, i) => {
    if (p?.tone && !PLACE_TONES.includes(p.tone)) add("content/benefits.js", `รางวัลที่ ${i + 1}: tone "${p.tone}" ใช้ไม่ได้ (ใช้ violet / blue / rose)`);
  });

  // criteria
  const rounds = c.criteria?.rounds;
  if (!Array.isArray(rounds)) add("content/criteria.js", "rounds ต้องเป็นรายการ [ ... ]");
  else
    rounds.forEach((r, i) => {
      const n = `criteria รอบที่ ${i + 1}${r?.title ? ` (${r.title})` : ""}`;
      if (!isObj(r) || !Array.isArray(r.rows)) return add("content/criteria.js", `${n}: ต้องมี rows เป็นรายการ [ ... ]`);
      if (blank(r.title)) add("content/criteria.js", `${n}: ยังไม่ได้ใส่ title`);
      let sum = 0;
      r.rows.forEach((row, j) => {
        if (!isObj(row) || blank(row.label)) add("content/criteria.js", `${n} เกณฑ์ที่ ${j + 1}: ยังไม่ได้ใส่ label`);
        if (typeof row?.pct !== "number" || row.pct <= 0) add("content/criteria.js", `${n} เกณฑ์ที่ ${j + 1}: pct ต้องเป็นตัวเลขมากกว่า 0 (ไม่ต้องใส่เครื่องหมาย "")`);
        else sum += row.pct;
      });
      if (r.rows.length && sum !== 100) add("content/criteria.js", `${n}: น้ำหนักรวมได้ ${sum}% (ควรเป็น 100%)`);
    });

  // brief
  if (!Array.isArray(c.brief?.days)) add("content/brief.js", "days ต้องเป็นรายการ [ ... ]");
  else
    c.brief.days.forEach((d, i) => {
      if (!isObj(d) || blank(d.day)) add("content/brief.js", `days วันที่ ${i + 1}: ยังไม่ได้ใส่ day`);
    });
  if (c.brief?.span != null && !Array.isArray(c.brief.span)) add("content/brief.js", "span ต้องเป็นรายการ [ ... ]");
  if (c.brief?.rules?.items != null && !Array.isArray(c.brief.rules.items)) add("content/brief.js", "rules.items ต้องเป็นรายการ [ ... ]");
  (Array.isArray(c.brief?.rules?.items) ? c.brief.rules.items : []).forEach((r, i) => {
    if (!isObj(r) || blank(r.text)) add("content/brief.js", `หลักเกณฑ์ข้อที่ ${i + 1}: ยังไม่ได้ใส่ text`);
  });

  // faq
  if (!Array.isArray(c.faq?.groups)) add("content/faq.js", "groups ต้องเป็นรายการ [ ... ]");
  else
    c.faq.groups.forEach((g, i) => {
      const n = `faq กลุ่มที่ ${i + 1}${g?.title ? ` (${g.title})` : ""}`;
      if (!isObj(g)) return add("content/faq.js", `${n}: ต้องเป็นก้อน { ... }`);
      if (blank(g.title)) add("content/faq.js", `${n}: ยังไม่ได้ใส่ title`);
      if (g.tone && !TONES.includes(g.tone)) add("content/faq.js", `${n}: tone "${g.tone}" ใช้ไม่ได้ (ใช้ red / blue / purple) จะใช้สีอัตโนมัติแทน`);
      if (!Array.isArray(g.items)) return add("content/faq.js", `${n}: items ต้องเป็นรายการ [ ... ]`);
      g.items.forEach((it, j) => {
        if (!isObj(it) || blank(it.q)) add("content/faq.js", `${n} ข้อที่ ${j + 1}: ยังไม่ได้ใส่คำถาม q`);
        else if (blank(it.a)) add("content/faq.js", `${n} ข้อที่ ${j + 1}: ยังไม่ได้ใส่คำตอบ a`);
      });
    });

  // sponsors
  if (!Array.isArray(c.sponsors?.tiers)) add("content/sponsors.js", "tiers ต้องเป็นรายการ [ ... ]");
  else
    c.sponsors.tiers.forEach((t, i) => {
      const n = `sponsors ระดับที่ ${i + 1}`;
      if (t?.size && !SIZES.includes(t.size)) add("content/sponsors.js", `${n}: size "${t.size}" ใช้ไม่ได้ (ใช้ lg / md / sm) จะใช้ md แทน`);
      if (t?.items != null && !Array.isArray(t.items)) return add("content/sponsors.js", `${n}: items ต้องเป็นรายการ [ ... ]`);
      (t?.items || []).forEach((it, j) => {
        if (blank(it?.name)) add("content/sponsors.js", `${n} รายการที่ ${j + 1}: ยังไม่ได้ใส่ name`);
        if (fileMissing(it?.logo)) add("content/sponsors.js", `${n} รายการที่ ${j + 1}: ไม่พบไฟล์ public${it.logo}`);
      });
    });

  // register
  if (badDate(c.register?.deadlineISO)) add("content/register.js", 'deadlineISO ต้องเป็นรูปแบบ "2027-02-15T23:59:59+07:00"');
  if (c.register?.units != null && (!Array.isArray(c.register.units) || c.register.units.length !== 4))
    add("content/register.js", "units ต้องมี 4 คำ (วัน, ชั่วโมง, นาที, วินาที)");

  return w;
}

let lastPrinted = "";
export function checkContent() {
  let list;
  try {
    list = collectWarnings();
  } catch (e) {
    list = [`ตรวจเนื้อหาไม่ได้: ${e.message}`];
  }
  const key = list.join("\n");
  if (key === lastPrinted) return;
  lastPrinted = key;
  if (list.length === 0) return;
  console.warn(`\n⚠  พบ ${list.length} จุดใน content/ ที่ควรตรวจ (เว็บยังทำงานได้ตามปกติ):\n${list.map((m) => `   • ${m}`).join("\n")}\n`);
}
