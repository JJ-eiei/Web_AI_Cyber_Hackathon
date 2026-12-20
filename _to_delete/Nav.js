import { site, navLinks } from "@/lib/content";

export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <a href="#top" className="nav__brand disp">
          <span className="nav__mark" aria-hidden="true" />
          AI CYBER HACKATHON
        </a>
        <nav className="nav__links" aria-label="เมนูหลัก">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="mono nav__link">
              {l.label}
            </a>
          ))}
          <a href={site.registerUrl} className="mono nav__cta">
            Register
          </a>
        </nav>
      </div>
    </header>
  );
}
