import { techTicker } from "@/lib/content";

export function TechTicker() {
  const items = [...techTicker, ...techTicker];

  return (
    <section className="px-0 py-6">
      <div className="border-y border-border bg-surface">
        <div className="relative mx-auto max-w-[100rem] overflow-hidden py-3">
          <div className="ticker-track flex min-w-max items-center gap-8 pr-8">
            {items.map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex items-center gap-8 text-sm font-medium tracking-wide text-muted"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
