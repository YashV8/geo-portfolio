import { H2, P } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";

export function Contact() {
  return (
    <section id="contact" className="py-32 md:py-48 text-center bg-muted/10 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <H2 className="text-4xl md:text-5xl lg:text-6xl tracking-tighter mb-6">Let's dominate AI Search.</H2>
        <P className="text-xl text-muted-foreground mb-10 max-w-xl mx-auto">
          Reach out directly to discuss your AI visibility challenges and growth goals. No complicated forms.
        </P>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="rounded-full px-8 bg-foreground text-background hover:bg-foreground/90 h-14 text-base" asChild>
            <a href="mailto:hello@example.com">Email Me</a>
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base border-foreground/20 hover:bg-muted" asChild>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
