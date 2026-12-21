"use client";

import { useEffect, useState } from "react";
import LogoMark from "./LogoMark";

// เมนูติดบน: หดลงเมื่อเลื่อนหน้า และขีดใต้เมนูตาม section ที่กำลังอ่าน
export default function SiteNav({ links, registerUrl, logo, brand, button }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y < 200) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = links
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter(Boolean);
    let io;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting && window.scrollY >= 200) setActive(e.target.id);
          });
        },
        { rootMargin: "-45% 0px -50% 0px" }
      );
      sections.forEach((s) => io.observe(s));
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (io) io.disconnect();
    };
  }, [links]);

  return (
    <header className={`nav${scrolled ? " nav--small" : ""}`}>
      <div className="nav__inner">
        <a href="#top" className="nav__brand disp">
          <LogoMark src={logo} size={scrolled ? 34 : 44} />
          {brand}
        </a>
        <nav className="nav__links" aria-label="เมนูหลัก">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav__link disp"
              aria-current={active === l.href.slice(1) ? "true" : undefined}
            >
              {l.num ? <span className="nav__num">{String(l.num).padStart(2, "0")}</span> : null}
              {l.label}
            </a>
          ))}
        </nav>
        {button ? (
          <a href={registerUrl} className="nav__cta disp">
            {button}
          </a>
        ) : null}
      </div>
    </header>
  );
}
