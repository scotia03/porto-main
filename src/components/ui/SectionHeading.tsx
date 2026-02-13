type SectionHeadingProps = {
  kicker: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={alignment}>
      <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
        {kicker}
      </p>
      <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/80">
          {description}
        </p>
      ) : null}
    </div>
  );
}
