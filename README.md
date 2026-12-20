# AI Cyber Hackathon — เว็บไซต์

Next.js (App Router) + JavaScript + CSS ธรรมดา

## รัน
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## แก้เนื้อหา
ข้อความทั้งหมดอยู่ในโฟลเดอร์ `content/` แยกตามส่วน — **อ่านวิธีแก้ที่ `EDITING.md`** (ช่องที่ขึ้นต้นด้วย `[ ]` คือข้อมูลที่ยังไม่มี รอเติม)
สไตล์อยู่ที่ `app/globals.css` (สี/ฟอนต์อยู่ใน `:root` ด้านบน)

## โครงสร้าง
- `app/` layout, page, globals.css
- `components/` SiteNav, Hero, Concept, Tracks, Timeline, Benefits, Criteria, Sponsors, Register, Footer (+ Countdown, StageStatus, RevealObserver, LogoMark)
- `content/` ข้อมูลทั้งหมด (site, hero, concept, tracks, timeline, benefits, criteria, sponsors, register)
- `lib/safe.js`, `lib/check-content.js` ตัวช่วยให้เว็บไม่พังเมื่อข้อมูลไม่ครบ + เตือนภาษาไทย

ฟอนต์ใช้ @fontsource (self-host) จึงไม่ต้องโหลดจาก Google ตอนรัน

## ใส่ Sponsor
แก้ที่ `content/sponsors.js` — เพิ่ม/ลบบรรทัดสปอนเซอร์ หรือเพิ่ม/ลบระดับ (tier) ได้เลย
วางไฟล์โลโก้ที่ `public/sponsors/` แล้วใส่ `logo: "/sponsors/ชื่อไฟล์.svg"` (แนะนำ SVG/PNG พื้นโปร่งใส)

## โลโก้ / วันที่ / นับถอยหลัง
- โลโก้งาน: วางไฟล์ใน `public/` แล้วตั้ง `site.logo` ใน `content/site.js` เช่น `"/logo.svg"` (ว่าง = แสดงกรอบ LOGO)
- นับถอยหลังปิดรับสมัคร: ใส่ `register.deadlineISO` ใน `content/register.js` เช่น `"2027-02-15T23:59:59+07:00"` (ว่าง = แสดง --)
- ป้าย "กำลังดำเนินการ / ผ่านไปแล้ว" บน Timeline: ใส่ `start` และ `end` (ISO) ในแต่ละ stage ที่ `timeline`
- วันที่ใน Timeline และรางวัลใน Benefits ตอนนี้เป็น placeholder ทั้งหมด

## Animation
ทุกตัวใช้ CSS + IntersectionObserver เล็กๆ (ไม่มีไลบรารี) และปิดอัตโนมัติเมื่อผู้ใช้ตั้งค่าลดการเคลื่อนไหวในระบบ
