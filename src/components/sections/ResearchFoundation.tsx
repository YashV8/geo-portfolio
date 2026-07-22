import { H2, H3, P } from "@/components/ui/Typography";

export function ResearchFoundation() {
  const topics = [
    "Large Language Models",
    "Retrieval-Augmented Generation (RAG)",
    "Information Retrieval",
    "Knowledge Graphs",
    "Entity-Based Search",
    "Semantic Search",
    "Natural Language Processing",
    "Search Ranking Systems"
  ];

  return (
    <section className="py-24 md:py-32 bg-background border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-4">Foundation</p>
            <H2 className="mb-6">Research-Backed Methodology</H2>
            <P className="text-muted-foreground text-lg leading-relaxed mb-6">
              Our AI visibility framework combines original experimentation with findings from leading research papers on LLM retrieval, search, and ranking architectures.
            </P>
            <p className="text-sm font-medium text-foreground italic border-l-2 border-accent pl-4 py-1">
              "Our methodology continuously evolves as new AI search and retrieval research is published."
            </p>
          </div>
          
          <div className="bg-muted/30 border border-border rounded-xl p-8 shadow-sm">
            <H3 className="text-lg mb-6 flex items-center">
              <span className="w-2 h-2 rounded-full bg-accent mr-3"></span>
              Core Research Disciplines
            </H3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
              {topics.map((topic, index) => (
                <li key={index} className="flex items-center text-sm font-medium text-muted-foreground">
                  <span className="text-foreground/30 mr-2 text-xs font-mono">{(index + 1).toString().padStart(2, '0')}</span>
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
