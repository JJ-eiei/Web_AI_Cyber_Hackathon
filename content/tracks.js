// สายการแข่งขัน
// เพิ่มสาย: ก๊อปบล็อก { ... }, ทั้งก้อนไปวางต่อท้าย แล้วแก้ข้อความ
//   name  ชื่อสาย (เว้นวรรคแรก = ขึ้นบรรทัดใหม่ หรือใช้ \n เอง)
//   tone  สีพื้น: "red" | "blue" | "purple"   (ไม่ใส่ = วนสีให้เอง)
//   items รายการหัวข้อย่อย ใส่กี่ข้อก็ได้

export const tracks = [
  {
    name: "Red Team",
    tone: "red",
    desc: "ใช้ AI/ML จำลองการโจมตีและค้นหาช่องโหว่",
    items: ["Social Engineering & Phishing", "AI & Chatbot Attack", "Web, App & IoT Testing"],
  },
  {
    name: "Blue Team",
    tone: "blue",
    desc: "ตรวจจับ ป้องกัน และวิเคราะห์ภัยคุกคาม",
    items: ["Scam & Fraud Protection", "Media & Privacy Protection", "System Defense & Incident Response"],
  },
  {
    name: "Purple Team",
    tone: "purple",
    desc: "ทดสอบเพื่อประเมินและยกระดับเกราะป้องกันทางไซเบอร์อย่างเป็นระบบ",
    items: ["Security Training Platform", "Attack vs. Detect Lab"],
  },
];

// สายอื่นๆ (บรรทัดเล็กใต้แถบสี) — ไม่ต้องการให้ลบทั้งสองบรรทัดนี้ หรือเว้นว่าง name: ""
export const othersTrack = {
  name: "Others",
  desc: "แนวคิดอื่นที่ตอบโจทย์หัวข้อหลัก [ตัวอย่างหรือขอบเขตของสาย Others]",
};
