type Props = { kicker: string; title: string; sub?: string };

export function SectionHead({ kicker, title, sub }: Props) {
  return (
    <div className="section-head reveal">
      <p className="kicker">{kicker.replace(/^\/\/\s*/, "")}</p>
      <h2>{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  );
}
