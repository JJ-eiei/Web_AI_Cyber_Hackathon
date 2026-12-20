// ส่วนบนสุดของหน้า (Hero)
// ขึ้นบรรทัดใหม่ในข้อความด้วย \n เช่น "AI CYBER\nHACKATHON"

export const hero = {
  title: "AI CYBER\nHACKATHON",
  text: "ใช้ AI รับมือภัยคุกคามทางไซเบอร์ ตั้งแต่ทดสอบ ตรวจจับ ป้องกัน ไปจนถึงยกระดับความปลอดภัย โดย AI Cyber Security Lab, KMITL",

  // ป้ายเหนือหัวข้อ (ซ้าย / กลาง / ขวา)
  redLabel: "Red Team",
  redNote: "จำลองการโจมตี",
  midLabel: "Purple",
  blueLabel: "Blue Team",
  blueNote: "ป้องกันและตรวจจับ",

  // ข้อมูลใต้ข้อความ (จะเพิ่มกี่ช่องก็ได้ ก๊อปบรรทัดไปวาง)
  facts: [
    { label: "วันที่", value: "[วันที่จัดงาน]" },
    { label: "รูปแบบ", value: "Online → Onsite" },
  ],

  button: "ลงทะเบียนเข้าร่วม",
};
