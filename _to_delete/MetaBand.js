import { site } from "@/lib/content";

const cells = [
  { k: "Date", v: site.date },
  { k: "Format", v: site.format },
  { k: "Organizer", v: site.organizerFull },
];

export default function MetaBand() {
  return (
    <section className="container">
      <dl className="meta">
        {cells.map((c) => (
          <div key={c.k}>
            <dt className="mono meta__k">{c.k}</dt>
            <dd className="disp meta__v">{c.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
