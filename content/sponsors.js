// ผู้สนับสนุน
//  - เพิ่ม/ลบสปอนเซอร์: เพิ่มหรือลบบรรทัด { name, logo, url }, ใน items
//  - ใส่โลโก้: วางไฟล์ไว้ที่ public/sponsors/ แล้วใส่ logo: "/sponsors/ชื่อไฟล์.svg"
//    (ไม่ใส่ logo = แสดงเป็นชื่อตัวอักษรแทน, ใส่ url = กดแล้วไปเว็บสปอนเซอร์)
//  - เพิ่ม/ลบระดับ (tier): ก๊อปหรือลบก้อน { title, size, items }
//    size: "lg" ใหญ่ | "md" กลาง | "sm" เล็ก
//  - ระดับไหนไม่มี items จะไม่แสดง ถ้าไม่เหลือเลย ทั้งส่วนจะหายไปเอง

export const sponsors = {
  heading: "ผู้สนับสนุน",
  tiers: [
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
  ],
};
