export function SectionTitle({ eyebrow, title, description, align = "left" }) {
  const alignClass = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-5 ${alignClass}`}>
      <p className="ui-section-label">{eyebrow}</p>
      <div className="space-y-4">
        <h2 className="fluid-section-heading max-w-3xl font-display text-text">{title}</h2>
        {description ? <p className="fluid-body max-w-2xl text-muted">{description}</p> : null}
      </div>
      <div className="ui-divider" />
    </div>
  );
}