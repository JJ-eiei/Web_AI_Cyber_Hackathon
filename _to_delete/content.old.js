// เนื้อหาทั้งหมดของเว็บอยู่ที่นี่ แก้ข้อความที่ไฟล์นี้ไฟล์เดียว
// ช่องที่ขึ้นต้นด้วย [ ] คือข้อมูลที่ยังไม่ยืนยัน รอเติม/แก้

export const site = {
  name: "AI Cyber Hackathon",
  organizer: "AI Cyber Security Lab",
  organizerFull: "AI Cyber Security Lab, KMITL",
  description:
    "AI Cyber Hackathon จัดโดย AI Cyber Security Lab, KMITL — แข่งขันนำ AI มารับมือภัยคุกคามทางไซเบอร์ ทั้ง Red Team, Blue Team และ Purple Team",
  logo: "", // วางไฟล์ที่ public/ แล้วใส่เช่น "/logo.svg" (ว่าง = แสดงกรอบ LOGO)
  date: "[วันที่จัดงาน]",
  format: "Online → Onsite",
  registerUrl: "#register", // เปลี่ยนเป็นลิงก์ลงทะเบียนจริง
  registerLabel: "[ลิงก์ลงทะเบียน]",
  deadline: "[วันที่ปิดรับสมัคร]",
  // เวลาปิดรับสมัครสำหรับนับถอยหลัง รูปแบบ ISO เช่น "2027-02-15T23:59:59+07:00"
  // ปล่อยว่างไว้ = แสดง -- ไปก่อน
  deadlineISO: "",
  teamSize: "[จำนวน]",
  contact: "[อีเมล / Facebook / Discord]",
};

export const navLinks = [
  { href: "#concept", label: "โจทย์" },
  { href: "#tracks", label: "สายการแข่งขัน" },
  { href: "#timeline", label: "กำหนดการ" },
  { href: "#benefits", label: "รางวัล" },
  { href: "#criteria", label: "เกณฑ์ตัดสิน" },
];

export const heroText =
  "ใช้ AI รับมือภัยคุกคามทางไซเบอร์ ตั้งแต่ทดสอบ ตรวจจับ ป้องกัน ไปจนถึงยกระดับความปลอดภัย โดย AI Cyber Security Lab, KMITL";

export const concept = {
  // แต่ละคำกริยามีสีตามทีม: แดง = โจมตี, น้ำเงิน = ป้องกัน, ม่วง = ยกระดับร่วมกัน
  before: "เราสามารถนำ AI มาประยุกต์ใช้เพื่อรับมือภัยคุกคามทางไซเบอร์ ทั้งการ",
  verbs: [
    { text: "ทดสอบ", color: "#FF8DB0" },
    { text: "ตรวจจับ", color: "#7FA6FF" },
    { text: "ป้องกัน", color: "#7FA6FF" },
  ],
  and: "และ",
  last: { text: "ยกระดับความปลอดภัย", color: "#B39DFF" },
  after: "ได้อย่างไร",
  note: "เลือกสร้าง Prototype ได้ทั้งฝั่งโจมตี ฝั่งป้องกัน หรือฝั่งที่ทดสอบและยกระดับระบบร่วมกัน",
};

export const tracks = [
  {
    name: ["Red", "Team"],
    tone: "red",
    desc: "ใช้ AI/ML จำลองการโจมตีและค้นหาช่องโหว่",
    items: ["Social Engineering & Phishing", "AI & Chatbot Attack", "Web, App & IoT Testing"],
  },
  {
    name: ["Blue", "Team"],
    tone: "blue",
    desc: "ตรวจจับ ป้องกัน และวิเคราะห์ภัยคุกคาม",
    items: ["Scam & Fraud Protection", "Media & Privacy Protection", "System Defense & Incident Response"],
  },
  {
    name: ["Purple", "Team"],
    tone: "purple",
    desc: "ทดสอบเพื่อประเมินและยกระดับเกราะป้องกันทางไซเบอร์อย่างเป็นระบบ",
    items: ["Security Training Platform", "Attack vs. Detect Lab"],
  },
];

export const othersTrack = {
  name: "Others",
  desc: "แนวคิดอื่นที่ตอบโจทย์หัวข้อหลัก [ตัวอย่างหรือขอบเขตของสาย Others]",
};

// Timeline: บันไดไต่สิทธิ์ guest -> user -> root
// date = ข้อความที่แสดง (ตัวอย่างทั้งหมด รอยืนยันจากผู้จัด)
// start/end = เวลาจริงแบบ ISO ใช้แสดงป้ายสถานะ "กำลังเปิด/ผ่านไปแล้ว" (ว่าง = ไม่แสดงป้าย)
export const timelineHeading = ["จาก guest", "สู่ root"];
export const timelineIntro =
  "สามด่านของการแข่งขัน ไล่ระดับสิทธิ์ขึ้นไปทีละขั้น เหมือนเจาะระบบจริง";
export const timelineNote = "วันที่ทั้งหมดเป็นตัวอย่าง รอยืนยันจากผู้จัด";
export const timeline = [
  {
    stage: "Stage 1 · Recon",
    uid: "guest",
    kicker: "หาช่องทางเข้า",
    title: "เปิดรับสมัคร",
    text: "ส่งทีมและข้อเสนอโครงการรอบ Online",
    date: "[15 ม.ค. – 15 ก.พ. 2570]",
    start: "",
    end: "",
    tone: "red",
  },
  {
    stage: "Stage 2 · Exploit",
    uid: "user",
    kicker: "เจอช่องโหว่",
    title: "ประกาศผล 10 ทีมสุดท้าย",
    text: "ทีมที่ผ่านเข้ารอบได้สิทธิ์ลงสนาม Onsite",
    date: "[1 มี.ค. 2570]",
    start: "",
    end: "",
    tone: "blue",
  },
  {
    stage: "Stage 3 · Root",
    uid: "0 (root)",
    kicker: "ยึดสิทธิ์สำเร็จ",
    title: "Onsite Hack Day",
    text: "พัฒนา Prototype ต่อหน้างาน ปิดท้ายด้วย Pitch และ Live Demo ต่อกรรมการ",
    date: "[20 – 21 มี.ค. 2570]",
    place: "[สถานที่] KMITL",
    start: "",
    end: "",
    tone: "purple",
  },
];

// Benefits: ทุกตัวเลข/รายการยังเป็น placeholder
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

export const criteria = {
  online: {
    title: "Online",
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
// - tier ไหนไม่มี items จะไม่แสดง ถ้าลบทุก tier หัวข้อ Sponsors จะหายไปทั้งส่วน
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
