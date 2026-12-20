import { site, register } from "@/content";
import { str } from "@/lib/safe";
import Countdown from "./Countdown";
import Lines from "./Lines";

export default function Register() {
  const u = Array.isArray(register?.units) && register.units.length === 4 ? register.units.map(str) : ["วัน", "ชั่วโมง", "นาที", "วินาที"];
  return (
    <section id="register" className="register">
      <div className="wrap register__grid">
        <h2 className="disp register__title" data-reveal>
          <Lines text={register?.title} />
        </h2>
        <div data-reveal style={{ "--i": 1 }}>
          {register?.deadlineLabel || register?.deadline ? (
            <div className="register__label">
              {str(register.deadlineLabel)} {str(register.deadline)}
            </div>
          ) : null}
          <Countdown target={str(register?.deadlineISO)} units={u} closedText={str(register?.closedText) || "ปิดรับสมัครแล้ว"} />
          {register?.teamSize ? (
            <p className="register__info">
              {str(register.teamLabel)} {str(register.teamSize)} {str(register.teamNote)}
            </p>
          ) : null}
          {register?.button ? (
            <a href={site?.registerUrl || "#register"} className="btn btn--light btn--lg disp">
              {str(register.button)}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
