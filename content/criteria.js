// เกณฑ์ตัดสิน
// เพิ่มรอบใหม่: ก๊อปบล็อก { title, rows } ใน rounds  (จะขึ้นเป็นแท็บเพิ่มเอง)
// เพิ่มเกณฑ์: ก๊อปบรรทัด { label, pct }, ใน rows — ความกว้างของช่องตามค่า pct
// ผลรวม pct ของแต่ละรอบควรเป็น 100 (ถ้าไม่ครบ จะมีคำเตือนในหน้าต่างที่รัน npm run dev)
//
// หมายเหตุ: PDF ต้นทางมีเกณฑ์ Onsite สองชุดไม่ตรงกัน ตอนนี้ใช้ชุดแรก รอผู้จัดยืนยัน

export const criteria = {
  heading: "กรรมการดูอะไร",
  intro: "ความกว้างของแต่ละช่องคือน้ำหนักคะแนน สลับดูเกณฑ์ของแต่ละรอบได้",
  // ข้อความใต้แถบ  {round} = ชื่อรอบ, {label} = เกณฑ์ที่หนักสุด, {pct} = น้ำหนัก
  summary: "รอบ {round} ให้น้ำหนักกับ {label} มากที่สุด ({pct}%)",
  rounds: [
    {
      title: "Online",
      rows: [
        { label: "Problem Statement & Challenge Fit", pct: 20 },
        { label: "Creativity & Innovation", pct: 30 },
        { label: "Business & impact", pct: 20 },
        { label: "Feasibility & Technical", pct: 15 },
        { label: "Scalability", pct: 15 },
      ],
    },
    {
      title: "Onsite",
      rows: [
        { label: "Clarity of the Problem", pct: 20 },
        { label: "Innovation of the Solution", pct: 20 },
        { label: "Prototype", pct: 25 },
        { label: "Business Implementation", pct: 20 },
        { label: "Pitch & Q&A", pct: 15 },
      ],
    },
  ],
};
