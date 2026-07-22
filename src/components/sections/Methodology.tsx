"use client";

import { useState } from "react";
import { H2, H3, P } from "@/components/ui/Typography";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function Methodology() {
  const [activeStep, setActiveStep] = useState<number | null>(0);

  const steps = [
    {
      title: "Prompt Mapping",
      description: "We start by mapping the most important user prompts that lead to your product category."
    },
    {
      title: "Competitor Analysis",
      description: "Analyzing how your competitors are being cited across major LLMs and identifying visibility gaps."
    },
    {
      title: "Entity Audit",
      description: "Auditing how well the LLM's internal knowledge graph understands your brand entity and offerings."
    },
    {
      title: "Citation Analysis",
      description: "Identifying which sources (Reddit, Quora, specific blogs) the AI relies on for its recommendations."
    },
    {
      title: "Content Opportunities",
      description: "Developing a strategic content roadmap tailored for Generative Engine Optimization (GEO)."
    },
    {
      title: "Distribution",
      description: "Executing Reddit authority campaigns and semantic SEO strategies to feed the models."
    },
    {
      title: "Measure AI Visibility",
      description: "Tracking your share of voice and sentiment across ChatGPT, Claude, and Perplexity over time."
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <H2 className="mb-16 text-center">Methodology</H2>
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className={cn(
                "rounded-xl border bg-background p-2 transition-all duration-300 cursor-pointer",
                activeStep === index ? "border-accent shadow-sm" : "hover:border-foreground/30"
              )}
              onClick={() => setActiveStep(activeStep === index ? null : index)}
            >
              <div className="flex justify-between items-center px-4 py-3">
                <H3 className="text-lg font-medium m-0 flex items-center">
                  <span className="text-muted-foreground mr-4 text-sm font-mono">{String(index + 1).padStart(2, '0')}</span>
                  {step.title}
                </H3>
                <ChevronDown className={cn("h-5 w-5 text-muted-foreground transition-transform duration-300", activeStep === index ? "rotate-180 text-accent" : "")} />
              </div>
              <AnimatePresence>
                {activeStep === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 pt-2">
                      <P className="!mt-0 text-muted-foreground ml-10">
                        {step.description}
                      </P>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
