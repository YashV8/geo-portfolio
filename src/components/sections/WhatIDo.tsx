import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { H2 } from "@/components/ui/Typography";

export function WhatIDo() {
  const services = [
    {
      title: "AI Visibility Audits",
      description: "Find why AI doesn't recommend your company.",
    },
    {
      title: "Generative Engine Optimization",
      description: "Improve AI discoverability.",
    },
    {
      title: "Entity Optimization",
      description: "Help AI understand what your company actually does.",
    },
    {
      title: "Reddit Authority",
      description: "Build discussions AI actually cites and trusts.",
    },
  ];

  return (
    <section id="services" className="py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <H2 className="mb-12">What I Do</H2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="bg-background hover:bg-muted/30 border-border group">
              <CardHeader>
                <CardTitle className="mb-3 group-hover:text-accent transition-colors">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
