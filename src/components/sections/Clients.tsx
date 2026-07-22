export function Clients() {
  const clients = ["Mine (formerly Fizz)", "Entelligence", "Awaken Tax", "Bounce"];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest text-center mb-12">
          Trusted by AI-Forward Startups
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {clients.map((client, index) => (
            <div key={index} className="text-xl md:text-2xl font-bold tracking-tight text-foreground transition-opacity hover:opacity-100 opacity-70">
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
