import { str } from "@/lib/safe";

// แถบหัวข้อส่วน: เลขลำดับ + ชื่อส่วนภาษาอังกฤษ (เลขมาจากลำดับใน content/site.js เอง)
export default function SectionHead({ num, label, tone }) {
  const n = Number(num);
  const hasNum = Number.isFinite(n) && n > 0;
  const text = str(label).trim();
  if (!hasNum && !text) return null;
  return (
    <div className={`sx${tone ? ` sx--${tone}` : ""}`} data-reveal>
      {hasNum ? <span className="sx__n disp">{String(n).padStart(2, "0")}</span> : null}
      {text ? <span className="sx__l disp">{text}</span> : null}
    </div>
  );
}
