// ============================================================
//  Track การแข่งขัน — น้องๆ เลือกลงแข่งได้ 1 Track ต่อทีม
//
//  เพิ่มตัวอย่างผลงานใน Track: เพิ่มบรรทัดใน items ของ Track นั้น
//      items: ["ตัวอย่างที่ 1", "ตัวอย่างที่ 2", "พิมพ์เพิ่มตรงนี้"],
//  เพิ่ม Track ใหม่: ก๊อปบล็อก { ... }, ทั้งก้อนไปวางต่อท้าย แล้วแก้ข้อความ
//  ลบ Track: ลบบล็อกนั้นทั้งก้อน (ปุ่มเลือก Track ด้านบนจะปรับตามเอง)
//
//   name   ชื่อ Track (เว้นวรรคแรก = ขึ้นบรรทัดใหม่ หรือใช้ \n เอง)
//   tone   สี: "red" | "blue" | "purple" | "lavender"  (ไม่ใส่ = วนสีให้เอง)
//          แก้เฉดสีจริงที่ content/theme.js
//   desc   คำอธิบายสั้นๆ
//   items  ตัวอย่างหัวข้อผลงาน ใส่กี่ข้อก็ได้ (เว้นว่าง [] ได้)
// ============================================================

export const tracksHead = {
  heading: "เลือกลงแข่ง\n1 Track",
  intro:
    "ตอนสมัคร แต่ละทีมเลือกได้ 1 Track แล้วส่งผลงาน 1 ชิ้นใน Track นั้น หัวข้อในแต่ละ Track เป็นเพียงตัวอย่าง ทีมตั้งโจทย์เองได้ [เปลี่ยน Track หลังสมัครได้หรือไม่]",
  pickLabel: "Track ที่เลือกได้", // ป้ายเล็กเหนือชื่อ Track
  itemsLabel: "หัวข้อตัวอย่าง", // ป้ายเล็กเหนือรายการตัวอย่าง
  countSuffix: "หัวข้อตัวอย่าง", // ต่อท้ายจำนวนบนปุ่มเลือก เช่น "3 หัวข้อตัวอย่าง"
};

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
  {
    name: "Others",
    tone: "lavender",
    desc: "แนวคิดอื่นที่ตอบโจทย์หัวข้อหลัก นอกเหนือจาก 3 Track ด้านบน",
    items: ["GRC & Privacy Policy Assistant", "Threat Intelligence & Trend Analysis"],
  },
];
