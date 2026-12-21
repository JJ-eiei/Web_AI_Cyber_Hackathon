// ============================================================
//  ข้อมูลทั่วไปของเว็บ + การเปิด/ปิด/สลับลำดับส่วนต่างๆ
//  แก้ได้แค่ข้อความ ไม่ต้องแตะโค้ด — ดูคู่มือที่ EDITING.md
//  ช่องที่ขึ้นต้นด้วย [ ] คือข้อมูลตัวอย่างที่ยังรอใส่ของจริง
// ============================================================

export const site = {
  name: "AI Cyber Hackathon",
  organizer: "AI Cyber Security Lab",
  // ข้อความที่ขึ้นตอนแชร์ลิงก์ / ผลค้นหา Google
  description:
    "AI Cyber Hackathon จัดโดย AI Cyber Security Lab, KMITL — แข่งขันนำ AI มารับมือภัยคุกคามทางไซเบอร์ ทั้ง Red Team, Blue Team และ Purple Team",
  // โลโก้งาน: วางไฟล์ในโฟลเดอร์ public/ แล้วใส่เช่น "/logo.svg"  (เว้นว่าง = แสดงกรอบ LOGO)
  logo: "",
  // ลิงก์ที่ปุ่ม "สมัคร" ทุกปุ่มจะพาไป (ใส่ลิงก์ฟอร์มจริง เช่น "https://forms.gle/xxxx")
  registerUrl: "#register",
};

// ข้อความในแถบเมนูด้านบน
export const nav = {
  brand: "AI CYBER HACKATHON",
  button: "สมัครเลย",
};

// ท้ายเว็บ
export const footer = {
  org: "AI Cyber Security Lab · KMITL",
  contact: "[อีเมล / Facebook / Discord]",
};

// ------------------------------------------------------------
//  ลำดับและการเปิด/ปิดของแต่ละส่วนในหน้าเว็บ (ต่อจาก Hero)
//   - สลับลำดับ: ย้ายบรรทัดขึ้น/ลง
//   - ซ่อนทั้งส่วน: เปลี่ยน show: true เป็น show: false
//   - nav: คำที่แสดงในเมนูด้านบน (เว้นว่าง "" = ไม่ขึ้นในเมนู)
//   - label: ชื่อภาษาอังกฤษข้างเลขหัวข้อ เช่น "01 Challenge" (เว้นว่าง "" = แสดงแต่เลข)
//   เลขหัวข้อ 01, 02, ... เรียงให้เองตามลำดับที่เปิดอยู่ ย้าย/ซ่อนส่วนแล้วเลขปรับตามเอง
//  id ที่ใช้ได้: concept, tracks, brief, timeline, benefits, criteria, faq, sponsors, register
// ------------------------------------------------------------
export const sections = [
  { id: "concept", show: true, nav: "โจทย์", label: "Challenge" },
  { id: "tracks", show: true, nav: "Track", label: "Track" },
  { id: "brief", show: true, nav: "ใครสมัครได้", label: "Eligibility" },
  { id: "timeline", show: true, nav: "กำหนดการ", label: "Agenda" },
  { id: "benefits", show: true, nav: "รางวัล", label: "Prizes" },
  { id: "criteria", show: true, nav: "เกณฑ์ตัดสิน", label: "Judging" },
  { id: "faq", show: true, nav: "FAQ", label: "FAQ" },
  { id: "sponsors", show: true, nav: "", label: "Sponsors" },
  { id: "register", show: true, nav: "", label: "" },
];
