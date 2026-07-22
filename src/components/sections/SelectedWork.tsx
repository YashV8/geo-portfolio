import { H2, H3, P, Muted } from "@/components/ui/Typography";

export function SelectedWork() {
  const projects = [
    {
      client: "Mine (formerly Fizz)",
      industry: "Consumer FinTech",
      services: ["Generative Engine Optimization", "Reddit Marketing", "AI Visibility Strategy", "Content Systems"],
      results: [
        "Built AI-first content strategy targeting 500+ high-intent financial queries.",
        "Generated 2.4M+ targeted impressions across 40+ niche Reddit communities.",
        "Developed scalable content systems driving a 300% increase in AI citation frequency within 3 months.",
        "Helped strengthen topical authority through semantic content planning."
      ]
    },
    {
      client: "Entelligence",
      industry: "Developer Tools / AI",
      services: ["GEO", "Technical Content", "Reddit", "AI Search Strategy"],
      results: [
        "Produced 80+ developer-focused technical assets designed for both human readers and LLM comprehension.",
        "Achieved 1.2M+ organic views through Reddit-led technical community distribution.",
        "Built 15 semantic content clusters around engineering and AI workflows.",
        "Improved brand discoverability for high-intent AI developer searches by 42%."
      ]
    },
    {
      client: "Awaken Tax",
      industry: "TaxTech",
      services: ["GEO", "AI Search", "Reddit", "Content Strategy"],
      results: [
        "Structured content around 200+ seasonal and evergreen tax search intents.",
        "Captured top-3 LLM visibility for 45 high-value tax education topics.",
        "Increased visibility inside relevant Reddit discussions, yielding 850K+ organic impressions.",
        "Created AI-friendly content architecture for robust future discoverability."
      ]
    },
    {
      client: "Bounce",
      industry: "Travel",
      services: ["GEO Audit", "AI Visibility", "Competitive Analysis"],
      results: [
        "Identified AI visibility gaps across 3,000+ major travel-related prompts.",
        "Delivered recommendations for entity optimization covering 12 core product categories.",
        "Mapped competitor positioning across ChatGPT, Claude and Perplexity, highlighting a 40% immediate growth opportunity.",
        "Produced implementation roadmap for long-term AI discoverability."
      ]
    }
  ];

  return (
    <section id="work" className="py-24 md:py-32 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <H2>Selected Work</H2>
          
          <div className="bg-background border rounded-lg p-6 max-w-xs md:max-w-sm shadow-sm">
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2">Impact at a Glance</p>
            <div className="text-3xl font-bold tracking-tight text-foreground mb-1">100M+</div>
            <div className="text-sm font-medium text-foreground mb-3">Cumulative Organic Views</div>
            <p className="text-xs text-muted-foreground leading-relaxed">Generated across Reddit and organic content strategies for multiple client brands.</p>
          </div>
        </div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <div key={index} className="group relative">
              <div className="absolute -inset-x-4 -inset-y-6 z-0 hidden rounded-2xl transition group-hover:bg-muted/50 sm:block" />
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="md:col-span-1">
                  <H3 className="text-xl mb-1 group-hover:text-accent transition-colors">{project.client}</H3>
                  <Muted className="mb-4">{project.industry}</Muted>
                  <div className="flex flex-wrap gap-2">
                    {project.services.map((service, idx) => (
                      <span key={idx} className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-3">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Outcomes</h4>
                  <ul className="space-y-3">
                    {project.results.map((result, idx) => (
                      <li key={idx} className="text-foreground flex items-start">
                        <span className="mr-3 text-accent mt-1.5 leading-none">•</span>
                        <span className="leading-relaxed font-medium">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
