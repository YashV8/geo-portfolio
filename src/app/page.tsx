import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Clients } from "@/components/sections/Clients";
import { WhatIDo } from "@/components/sections/WhatIDo";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Research } from "@/components/sections/Research";
import { ResearchFoundation } from "@/components/sections/ResearchFoundation";
import { Methodology } from "@/components/sections/Methodology";
import { Services } from "@/components/sections/Services";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Clients />
        <WhatIDo />
        <SelectedWork />
        <Research />
        <ResearchFoundation />
        <Methodology />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
