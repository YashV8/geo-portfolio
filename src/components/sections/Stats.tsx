export function Stats() {
  const stats = [
    { value: "100M+", label: "Cumulative Organic Views" },
    { value: "5+", label: "US Startups Supported" },
    { value: "4", label: "Major LLM Ecosystems Researched" },
  ];

  const platforms = ["Reddit", "ChatGPT", "Claude", "Gemini", "Perplexity"];
  const disciplines = ["Research", "Strategy", "Implementation"];

  return (
    <section className="py-20 border-y bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 divide-y sm:divide-y-0 sm:divide-x divide-border mb-12">
          {stats.map((stat, i) => (
            <div key={i} className="pt-8 sm:pt-0 first:pt-0 sm:px-8 first:pl-0 last:pr-0 flex flex-col justify-center text-center sm:text-left">
              <span className="text-5xl md:text-6xl font-bold tracking-tighter text-foreground mb-3">
                {stat.value}
              </span>
              <span className="text-sm md:text-base text-muted-foreground font-medium leading-tight">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-border pt-10">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
              Studied Ecosystems
            </h4>
            <div className="flex flex-wrap gap-2">
              {platforms.map(platform => (
                <span key={platform} className="inline-flex items-center px-3 py-1 rounded-full border border-border/60 bg-muted/30 text-xs font-medium text-foreground">
                  {platform}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
              Core Disciplines
            </h4>
            <div className="flex flex-wrap gap-2">
              {disciplines.map(discipline => (
                <span key={discipline} className="inline-flex items-center px-3 py-1 rounded-full border border-accent/20 bg-accent/10 text-xs font-medium text-accent">
                  {discipline}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
