import Link from "next/link";
import { P } from "@/components/ui/Typography";

export function Footer() {
  return (
    <footer className="border-t py-12 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="font-bold text-lg tracking-tight">Yashwanth Vuppula</span>
          <P className="!mt-2 text-sm text-muted-foreground max-w-sm">
            Helping companies become the brands that ChatGPT, Claude, Gemini and Perplexity recommend.
          </P>
        </div>
        <div className="flex gap-6">
          <Link href="mailto:hello@example.com" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Email
          </Link>
          <Link href="https://linkedin.com" target="_blank" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            LinkedIn
          </Link>
          <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Book a Call
          </Link>
        </div>
      </div>
    </footer>
  );
}
