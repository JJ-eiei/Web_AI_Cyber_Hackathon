// เนื้อหาทั้งหมดของเว็บอยู่ที่นี่ แก้ข้อความที่ไฟล์นี้ไฟล์เดียว
// ช่องที่ขึ้นต้นด้วย [ ] คือข้อมูลที่ PDF ยังไม่มี รอเติม

export const site = {
  name: "AI Cyber Hackathon",
  organizer: "AI Cyber Lab",
  organizerFull: "AI Cyber Lab, KMITL",
  description:
    "AI Cyber Hackathon จัดโดย AI Cyber Lab, KMITL — แข่งขันนำ AI มารับมือภัยคุกคามทางไซเบอร์ ทั้ง Red Team, Blue Team และ Purple Team",
  date: "[วันที่จัดงาน]",
  format: "Online → Onsite",
  registerUrl: "#register", // เปลี่ยนเป็นลิงก์ลงทะเบียนจริง
  registerLabel: "[ลิงก์ลงทะเบียน]",
  deadline: "[วันที่ปิดรับสมัคร]",
  teamSize: "[จำนวน]",
  contact: "[อีเมล / Facebook / Discord]",
};

export const navLinks = [
  { href: "#concept", label: "Concept" },
  { href: "#tracks", label: "Tracks" },
  { href: "#criteria", label: "Criteria" },
  { href: "#sponsors", label: "Sponsors" },
];

export const heroText =
  "ใช้ AI รับมือภัยคุกคามทางไซเบอร์ ตั้งแต่ทดสอบ ตรวจจับ ป้องกัน ไปจนถึงยกระดับความปลอดภัย เลือกสร้าง Prototype ได้ทั้ง Red, Blue และ Purple Team";

export const verbs = [
  { no: "01", th: "ทดสอบ", en: "Test" },
  { no: "02", th: "ตรวจจับ", en: "Detect" },
  { no: "03", th: "ป้องกัน", en: "Protect" },
  { no: "04", th: "ยกระดับความปลอดภัย", en: "Elevate" },
];

export const tracks = [
  {
    no: "01",
    name: "Red Team",
    tone: "red",
    desc: "ใช้ AI/ML จำลองการโจมตีและค้นหาช่องโหว่",
    items: ["Social Engineering & Phishing", "AI & Chatbot Attack", "Web, App & IoT Testing"],
  },
  {
    no: "02",
    name: "Blue Team",
    tone: "blue",
    desc: "ตรวจจับ ป้องกัน และวิเคราะห์ภัยคุกคาม",
    items: ["Scam & Fraud Protection", "Media & Privacy Protection", "System Defense & Incident Response"],
  },
  {
    no: "03",
    name: "Purple Team",
    tone: "purple",
    desc: "ทดสอบเพื่อประเมินและยกระดับเกราะป้องกันทางไซเบอร์อย่างเป็นระบบ",
    items: ["Security Training Platform", "Attack vs. Detect Lab"],
  },
  {
    no: "04",
    name: "Others",
    tone: "other",
    desc: "แนวคิดอื่นที่ตอบโจทย์หัวข้อหลัก",
    items: ["[ตัวอย่างหรือขอบเขตของสาย Others]"],
  },
];

export const criteria = {
  online: {
    title: "Online",
    note: "Round 1 · 100%",
    rows: [
      { label: "Problem Statement & Challenge Fit", pct: 20 },
      { label: "Creativity & Innovation", pct: 30 },
      { label: "Business & impact", pct: 20 },
      { label: "Feasibility & Technical", pct: 15 },
      { label: "Scalability", pct: 15 },
    ],
  },
  onsite: {
    title: "Onsite",
    note: "Final · 100%",
    rows: [
      { label: "Clarity of the Problem", pct: 20 },
      { label: "Innovation of the Solution", pct: 20 },
      { label: "Prototype", pct: 25 },
      { label: "Business Implementation", pct: 20 },
      { label: "Pitch & Q&A", pct: 15 },
    ],
  },
};

// ---------------------------------------------------------------
// Sponsors
// - เพิ่ม/ลบสปอนเซอร์: เพิ่มหรือลบบรรทัด { name, logo, url } ใน items
// - ใส่โลโก้: วางไฟล์ไว้ที่ public/sponsors/ แล้วระบุ logo: "/sponsors/ชื่อไฟล์.svg"
//   (ไม่ใส่ logo จะแสดงเป็นชื่อตัวอักษรแทน)
// - เพิ่ม/ลบระดับ (tier): เพิ่มหรือลบก้อน { title, size, items }
//   size: "lg" ใหญ่ | "md" กลาง | "sm" เล็ก
// - ถ้า tier ไหนไม่มี items จะไม่แสดง ถ้าลบทุก tier หัวข้อ Sponsors จะหายไปทั้งส่วน
// ---------------------------------------------------------------
export const sponsorsHeading = "ผู้สนับสนุน";

export const sponsors = [
  {
    title: "Main Sponsor",
    size: "lg",
    items: [{ name: "[Main Sponsor]", logo: "", url: "" }],
  },
  {
    title: "Sponsors",
    size: "md",
    items: [
      { name: "[Sponsor 1]", logo: "", url: "" },
      { name: "[Sponsor 2]", logo: "", url: "" },
      { name: "[Sponsor 3]", logo: "", url: "" },
    ],
  },
  {
    title: "Supporters",
    size: "sm",
    items: [
      { name: "[Supporter 1]", logo: "", url: "" },
      { name: "[Supporter 2]", logo: "", url: "" },
      { name: "[Supporter 3]", logo: "", url: "" },
      { name: "[Supporter 4]", logo: "", url: "" },
    ],
  },
];
