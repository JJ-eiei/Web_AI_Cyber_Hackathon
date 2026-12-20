// ถ้ายังไม่มีไฟล์โลโก้ จะแสดงกรอบ LOGO ไว้ก่อน (ตั้งค่าที่ site.logo ใน content/site.js)
export default function LogoMark({ src, alt = "", size = 44 }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} width={size} height={size} className="logo logo--img" />;
  }
  return (
    <span className="logo logo--empty" style={{ width: size, height: size }} aria-hidden="true">
      LOGO
    </span>
  );
}
