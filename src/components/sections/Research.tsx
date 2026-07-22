import { H2 } from "@/components/ui/Typography";
import { ArrowUpRight } from "lucide-react";

export function Research() {
  const publications = [
    "Why ChatGPT Doesn't Recommend Most SaaS Companies",
    "Reverse Engineering AI Recommendations",
    "The Anatomy of an AI Citation",
    "Why Reddit Is Becoming AI's Favorite Knowledge Source",
    "Entity Optimization Explained",
    "The Future of Search",
    "Understanding AI Visibility",
    "How LLMs Rank Brands"
  ];

  return (
    <section id="research" className="py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <H2 className="mb-12 border-b pb-4">My Research</H2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {publications.map((pub, index) => (
            <div 
              key={index} 
              className="flex flex-col justify-between p-6 rounded-lg border bg-background transition-all duration-300"
            >
              <h3 className="text-xl font-medium leading-snug tracking-tight pr-8">
                {pub}
              </h3>
              <div className="mt-6 flex items-center text-xs font-semibold uppercase tracking-wider text-muted-foreground/60">
                Coming Soon
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
