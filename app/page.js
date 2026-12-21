import SiteNav from "@/components/SiteNav";
import Hero from "@/components/Hero";
import Concept from "@/components/Concept";
import Tracks from "@/components/Tracks";
import Brief from "@/components/Brief";
import Timeline from "@/components/Timeline";
import Benefits from "@/components/Benefits";
import Criteria from "@/components/Criteria";
import Faq from "@/components/Faq";
import Sponsors from "@/components/Sponsors";
import Register from "@/components/Register";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import { site, nav, sections } from "@/content";
import { arr, str } from "@/lib/safe";

// id ใน content/site.js -> คอมโพเนนต์
const REGISTRY = {
  concept: Concept,
  tracks: Tracks,
  brief: Brief,
  timeline: Timeline,
  benefits: Benefits,
  criteria: Criteria,
  faq: Faq,
  sponsors: Sponsors,
  register: Register,
};

export default function Home() {
  // ส่วนที่เปิดอยู่ ตามลำดับที่เขียนใน content/site.js (id ซ้ำ/ไม่รู้จักจะถูกข้าม)
  const seen = new Set();
  const active = arr(sections).filter((s) => {
    if (s.show === false || !REGISTRY[s.id] || seen.has(s.id)) return false;
    seen.add(s.id);
    return true;
  });
  // เลขหัวข้อเรียงตามลำดับที่เปิดอยู่ (ส่วน register ไม่มีเลข)
  let n = 0;
  const numbered = active.map((s) => ({ ...s, num: s.id === "register" ? 0 : ++n }));
  const links = numbered
    .filter((s) => str(s.nav).trim())
    .map((s) => ({ href: `#${s.id}`, label: s.nav, num: s.num }));

  return (
    <>
      <SiteNav links={links} registerUrl={site?.registerUrl || "#register"} logo={site?.logo} brand={str(nav?.brand)} button={str(nav?.button)} />
      <main>
        <Hero />
        {numbered.map((s) => {
          const Section = REGISTRY[s.id];
          return <Section key={s.id} num={s.num} label={str(s.label)} />;
        })}
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
