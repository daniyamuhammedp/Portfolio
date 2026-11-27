export default function SectionHeader({ index, label, title, description, align = "left" }) {
  return (
    <div className={`flex flex-col gap-4 ${align === "center" ? "items-center text-center" : ""}`}>
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] text-primary">{index}</span>
        <span className="h-px w-8 bg-white/20" />
        <span className="eyebrow">{label}</span>
      </div>
      <h2 className="max-w-2xl text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.02]">{title}</h2>
      {description ? (
        <p className="max-w-xl text-base text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}