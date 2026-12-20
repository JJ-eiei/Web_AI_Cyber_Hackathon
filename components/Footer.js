import { site, footer } from "@/content";
import { str } from "@/lib/safe";
import LogoMark from "./LogoMark";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div className="disp footer__org">
          <LogoMark src={site?.logo} size={44} />
          {str(footer?.org)}
        </div>
        {footer?.contact ? <div className="footer__contact">{str(footer.contact)}</div> : null}
      </div>
    </footer>
  );
}
