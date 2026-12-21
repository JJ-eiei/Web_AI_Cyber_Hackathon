import { faq } from "@/content";
import { arr, str, toneAt } from "@/lib/safe";
import Lines from "./Lines";
import Rich from "./Rich";
import SectionHead from "./SectionHead";

export default function Faq({ num, label }) {
  const groups = arr(faq?.groups).filter((g) => arr(g.items).length > 0);
  if (groups.length === 0) return null;
  return (
    <section id="faq" className="wrap section faq">
      <SectionHead num={num} label={label} />
      <div className="faq__grid">
        <div className="faq__side" data-reveal>
          {faq?.heading ? (
            <h2 className="disp h2 faq__h">
              <Lines text={faq.heading} />
            </h2>
          ) : null}
          {faq?.intro ? <p className="faq__intro">{str(faq.intro)}</p> : null}
          {faq?.contact ? (
            <p className="faq__contact">
              <Rich text={faq.contact} />
            </p>
          ) : null}
        </div>

        <div className="faq__main">
          {groups.map((g, gi) => (
            <div key={gi} className={`fgroup fgroup--${toneAt(g.tone, gi)}`} data-reveal style={{ "--i": gi }}>
              <div className="disp fgroup__title">
                <span className="fgroup__bar" aria-hidden="true" />
                {str(g.title)}
              </div>
              <div className="fgroup__list">
                {arr(g.items).filter((it) => str(it.q).trim()).map((it, ii) => (
                  <details key={ii} className="fq" open={it.open === true}>
                    <summary className="fq__sum">
                      <span className="disp fq__verdict">{str(it.verdict)}</span>
                      <span className="disp fq__q">{str(it.q)}</span>
                      <span className="disp fq__plus" aria-hidden="true">+</span>
                    </summary>
                    <div className="fq__a">
                      <Rich text={it.a} />
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
