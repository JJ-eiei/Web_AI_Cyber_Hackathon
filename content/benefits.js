// สิ่งที่ได้กลับไป (รางวัล + สิทธิประโยชน์)
// ทุกตัวเลขตอนนี้เป็น placeholder — แก้เป็นของจริงได้เลย
//   total       เงินรางวัลรวม (เว้นว่าง = ไม่แสดงก้อนใหญ่)
//   places      รางวัลแต่ละอันดับ  tone: "violet" | "blue" | "rose",  big: true = ตัวใหญ่
//   perks       สิทธิประโยชน์อื่นๆ (ลบหมด = ไม่แสดงแถวนี้)

export const benefits = {
  heading: "สิ่งที่ได้กลับไป",
  totalLabel: "เงินรางวัลรวม",
  total: "[฿XXX,XXX]",
  places: [
    { label: "ชนะเลิศ", amount: "[฿XX,XXX]", tone: "violet", big: true },
    { label: "รองชนะเลิศอันดับ 1", amount: "[฿XX,XXX]", tone: "blue" },
    { label: "รองชนะเลิศอันดับ 2", amount: "[฿XX,XXX]", tone: "rose" },
  ],
  perks: [
    { title: "เกียรติบัตร", text: "[สำหรับทีมที่ผ่านเข้ารอบ Onsite]" },
    { title: "Mentor ระหว่าง Hack Day", text: "[คำแนะนำจากทีม AI Cyber Security Lab]" },
    { title: "[สิทธิประโยชน์อื่น]", text: "[เช่น โอกาสฝึกงาน หรือต่อยอดโครงการ]" },
  ],
};
