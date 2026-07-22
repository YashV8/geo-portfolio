import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { H2, P } from "@/components/ui/Typography";

export function Services() {
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <H2 className="mb-12 text-center">Services</H2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="flex flex-col border-border bg-background hover:border-accent transition-colors">
            <CardHeader>
              <CardTitle className="text-2xl">AI Visibility Audit</CardTitle>
              <P className="text-muted-foreground mt-2">Comprehensive analysis of how AI engines view your brand.</P>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-end">
              <ul className="space-y-3 mt-6">
                <li className="flex items-center text-sm font-medium">
                  <span className="text-accent mr-3">✓</span> Prompt testing
                </li>
                <li className="flex items-center text-sm font-medium">
                  <span className="text-accent mr-3">✓</span> Competitor benchmarking
                </li>
                <li className="flex items-center text-sm font-medium">
                  <span className="text-accent mr-3">✓</span> Entity analysis
                </li>
                <li className="flex items-center text-sm font-medium">
                  <span className="text-accent mr-3">✓</span> Citation opportunities
                </li>
                <li className="flex items-center text-sm font-medium">
                  <span className="text-accent mr-3">✓</span> GEO roadmap
                </li>
              </ul>
            </CardContent>
          </Card>
          
          <Card className="flex flex-col border-border bg-foreground text-background">
            <CardHeader>
              <CardTitle className="text-2xl text-background">Fractional AI Search Strategy</CardTitle>
              <P className="text-background/80 mt-2">Ongoing partnership to execute and win AI real estate.</P>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-end">
              <ul className="space-y-3 mt-6">
                <li className="flex items-center text-sm font-medium text-background/90">
                  <span className="text-accent mr-3">✓</span> Monthly consulting
                </li>
                <li className="flex items-center text-sm font-medium text-background/90">
                  <span className="text-accent mr-3">✓</span> Implementation
                </li>
                <li className="flex items-center text-sm font-medium text-background/90">
                  <span className="text-accent mr-3">✓</span> Content strategy
                </li>
                <li className="flex items-center text-sm font-medium text-background/90">
                  <span className="text-accent mr-3">✓</span> Entity optimization
                </li>
                <li className="flex items-center text-sm font-medium text-background/90">
                  <span className="text-accent mr-3">✓</span> Reddit growth
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
