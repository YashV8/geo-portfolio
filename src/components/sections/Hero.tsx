"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { H1, P } from "@/components/ui/Typography";

export function Hero() {
  return (
    <section className="relative pt-16 pb-16 md:pt-28 md:pb-24 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <H1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tighter !leading-[1.1] mb-8 font-medium">
            Helping brands become the answer AI recommends.
          </H1>
          <P className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed mb-10">
            I help startups increase their visibility across ChatGPT, Claude, Gemini and Perplexity through Generative Engine Optimization (GEO), entity optimization, Reddit authority and AI-first content strategy.
          </P>
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Button size="lg" className="rounded-full h-12 px-8 text-base bg-accent text-accent-foreground hover:bg-accent/90" asChild>
              <a href="#research">View Research</a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full h-12 px-8 text-base border-foreground text-foreground hover:bg-foreground hover:text-background" asChild>
              <a href="#contact">Book AI Visibility Audit</a>
            </Button>
          </div>
          
          <div className="border-t border-border pt-8 max-w-2xl">
            <p className="text-sm md:text-base text-muted-foreground font-medium leading-relaxed">
              Methodology informed by published research on LLMs, semantic search, retrieval systems and information architecture.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
