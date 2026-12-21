import { brief } from "@/content";
import { arr, str } from "@/lib/safe";
import Rich from "./Rich";
import SectionHead from "./SectionHead";

export default function Brief({ num, label }) {
  const days = arr(brief?.days);
  const span = arr(brief?.span);
  const rules = arr(brief?.rules?.items);
  const eligible = brief?.eligible;
  const venue = brief?.venue;

  // แถบวัน: วันแดง/น้ำเงินสลับกัน และมีแถบม่วงคั่นระหว่างวัน (ถ้าใส่ span)
  const cells = [];
  days.forEach((d, i) => {
    if (i > 0 && span.length > 0) cells.push({ kind: "span" });
    cells.push({ kind: "day", d, tone: i % 2 === 0 ? "red" : "blue", i });
  });

  return (
    <section id="brief" className="wrap section brief">
      <SectionHead num={num} label={label} />
      {brief?.heading ? (
        <h2 className="disp h2 brief__h" data-reveal>
          {str(brief.heading)}
        </h2>
      ) : null}

      {days.length > 0 ? (
        <div className="datebar" data-reveal style={{ "--cols": cells.map((c) => (c.kind === "span" ? "minmax(96px, 1.15fr)" : "minmax(0, 5fr)")).join(" ") }}>
          {cells.map((c, k) =>
            c.kind === "span" ? (
              <div key={k} className="datebar__span">
                {span.map((s, j) => (
                  <Fragment2 key={j} first={j === 0}>
                    <div>
                      <div className="disp datebar__n">{str(s.n)}</div>
                      <div className="disp datebar__unit">{str(s.unit)}</div>
                    </div>
                  </Fragment2>
                ))}
              </div>
            ) : (
              <div key={k} className={`datebar__day datebar__day--${c.tone}`} style={{ "--s": c.i }}>
                <div className="disp datebar__label">{str(c.d.label)}</div>
                <div>
                  <div className="disp datebar__day-n">{str(c.d.day)}</div>
                  <div className="disp datebar__month">{str(c.d.month)}</div>
                </div>
              </div>
            )
          )}
        </div>
      ) : null}

      {venue?.value ? (
        <div className="venue" data-reveal style={{ "--i": 1 }}>
          {venue.label ? <div className="venue__label">{str(venue.label)}</div> : null}
          <div className="disp venue__value">{str(venue.value)}</div>
        </div>
      ) : null}

      <div className="elig">
        {eligible?.big ? (
          <div data-reveal>
            {eligible.label ? <div className="disp elig__label">{str(eligible.label)}</div> : null}
            <div className="disp elig__big">{str(eligible.big)}</div>
            {eligible.text ? <p className="elig__text">{str(eligible.text)}</p> : null}
          </div>
        ) : null}

        {rules.length > 0 ? (
          <div data-reveal style={{ "--i": 1 }}>
            {brief?.rules?.label ? <div className="disp elig__label">{str(brief.rules.label)}</div> : null}
            <ol className="rules">
              {rules.map((r, i) => (
                <li key={i} className={`rule${r.highlight ? " rule--hi" : ""}`}>
                  <span className="disp rule__n">{String(i + 1).padStart(2, "0")}</span>
                  <div className="rule__body">
                    {r.tag ? <span className="disp rule__tag">{str(r.tag)}</span> : null}
                    <Rich text={r.text} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </div>
    </section>
  );
}

// เส้นคั่นระหว่าง "วัน" กับ "คืน" ในแถบม่วง
function Fragment2({ first, children }) {
  return (
    <>
      {first ? null : <div className="datebar__rule" aria-hidden="true" />}
      {children}
    </>
  );
}
