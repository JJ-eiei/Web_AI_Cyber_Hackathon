import { timeline } from "@/content";
import { arr, str } from "@/lib/safe";
import Lines from "./Lines";
import Rich from "./Rich";
import SectionHead from "./SectionHead";
import Agenda from "./Agenda";

// ทำข้อมูลแต่ละด่านให้เป็นค่าธรรมดาที่ปลอดภัย (ด่านที่ไม่มี title จะถูกข้าม)
function normalize(stages, prefix) {
  let lastGroup = "";
  const rows = [];
  stages.forEach((s, i) => {
    const title = str(s.title).trim();
    if (!title) return;
    const group = str(s.group).trim();
    const showGroup = group !== "" && group !== lastGroup;
    if (group) lastGroup = group;
    const n = Number(s.step);
    const step = Number.isFinite(n) && n > 0 ? Math.round(n) : i + 1;
    const phase = str(s.phase).trim();
    rows.push({
      title,
      text: str(s.text),
      date: str(s.date),
      place: str(s.place),
      group: showGroup ? group : "",
      kicker: phase ? `${prefix} ${step}` : "",
      phase,
      start: str(s.start),
      end: str(s.end),
    });
  });
  return rows;
}

export default function Timeline({ num, label }) {
  const prefix = str(timeline?.phasePrefix) || "Kill Chain";
  const rows = normalize(arr(timeline?.stages), prefix);
  if (rows.length === 0) return null;
  const labels = { live: "กำลังดำเนินการ", done: "ผ่านไปแล้ว", ...(timeline?.labels || {}) };
  return (
    <section id="timeline" className="wrap section agenda-sec">
      <SectionHead num={num} label={label} />
      <div className="head-row">
        <h2 className="disp h2" data-reveal>
          <Lines text={timeline?.heading} />
        </h2>
        {timeline?.intro ? (
          <p className="head-row__text" data-reveal style={{ "--i": 1 }}>
            {str(timeline.intro)}
          </p>
        ) : null}
      </div>
      <Agenda stages={rows} labels={{ live: str(labels.live), done: str(labels.done) }} />
      {timeline?.note ? (
        <p className="fineprint">
          <Rich text={timeline.note} />
        </p>
      ) : null}
    </section>
  );
}
