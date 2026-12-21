import { sponsors } from "@/content";
import { arr, oneOf, str } from "@/lib/safe";
import SectionHead from "./SectionHead";

function Cell({ item }) {
  const name = str(item.name);
  const logo = str(item.logo).trim();
  const url = str(item.url).trim();
  const className = logo ? "sponsor sponsor--logo" : "sponsor disp";
  // eslint-disable-next-line @next/next/no-img-element
  const inner = logo ? <img src={logo} alt={name} loading="lazy" /> : name;

  if (url) {
    return (
      <a href={url} className={className} target="_blank" rel="noopener noreferrer" aria-label={name}>
        {inner}
      </a>
    );
  }
  return <div className={className}>{inner}</div>;
}

export default function Sponsors({ num, label }) {
  const tiers = arr(sponsors?.tiers)
    .map((t) => ({ ...t, items: arr(t.items) }))
    .filter((t) => t.items.length > 0);
  if (tiers.length === 0) return null;

  return (
    <section id="sponsors" className="wrap section">
      <SectionHead num={num} label={label} />
      {sponsors?.heading ? (
        <h2 className="disp h2" data-reveal>
          {str(sponsors.heading)}
        </h2>
      ) : null}
      <div>
        {tiers.map((tier, i) => (
          <div key={i} className={`tier tier--${oneOf(tier.size, ["lg", "md", "sm"], "md")}`} data-reveal>
            {tier.title ? <div className="disp tier__title">{str(tier.title)}</div> : null}
            <div className="tier__grid">
              {tier.items.map((item, j) => (
                <Cell key={j} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
