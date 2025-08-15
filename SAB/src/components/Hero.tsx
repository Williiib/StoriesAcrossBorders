import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";


const Hero = () => {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
  };

  return (
    <section aria-label="Stories Across Borders hero" className="relative">
      <header className="container flex items-center justify-between py-6">
        <Link to="/" className="text-2xl font-semibold text-primary">
          Stories Across Borders
        </Link>
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <Link to="/purpose" className="hover:text-foreground transition-colors">Purpose</Link>
          <Link to="/how" className="hover:text-foreground transition-colors">How</Link>
          <Link to="/book-speaker" className="hover:text-foreground transition-colors">Book a speaker</Link>
          <Link to="/become-speaker" className="hover:text-foreground transition-colors">Become a speaker</Link>
          <Button variant="default" className="md:ml-2" asChild>
            <Link to="/discover-speakers">Discover speakers</Link>
          </Button>
        </nav>
      </header>

      <main
        ref={ref}
        onPointerMove={handlePointerMove}
        className="container relative overflow-hidden rounded-2xl border bg-card/60 backdrop-blur supports-[backdrop-filter]:bg-card/60"
      >
        {/* Reactive glow following the pointer */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-[background] duration-300 [background:radial-gradient(600px_circle_at_var(--x,_var(--y)),hsl(var(--primary)/var(--glow-strength)),transparent_60%)]"
        />
        {/* Ambient soft pink glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-40 top-10 h-[40rem] w-[40rem] rounded-full blur-3xl opacity-60 animate-glow-pulse [background:radial-gradient(closest-side,hsl(var(--brand-pink)),transparent)]"
        />

        <section className="relative grid grid-cols-1 items-center gap-10 px-6 py-14 md:grid-cols-2 md:px-10 lg:py-20">
          <article>
            <h1 className="text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              <span className="block">Be curious.</span>
              <span className="block">Be inspired.</span>
              <span className="block">Hear the life stories of global citizens.</span>
            </h1>
            <div className="mt-5 h-1.5 w-64 rounded-full bg-primary/70" aria-hidden />

            <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Stories Across Borders is a counter movement to polarization and the
              pressure on educational resources. We promote global citizenship and
              inspire positive change through personal stories from individuals with
              cross-cultural experiences.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <Button size="lg" asChild>
                <Link to="/discover-speakers">Discover speakers</Link>
              </Button>
            </div>
          </article>

          <aside className="relative">
            <div className="absolute -right-6 -top-6 -z-10 h-72 w-72 rounded-xl bg-primary/30 blur-2xl" aria-hidden />
            <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-xl border bg-card shadow-xl" style={{ boxShadow: "var(--shadow-elegant)" }}>
              <img
                src="/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png"
                width={1024}
                height={768}
                loading="lazy"
                alt="Child pointing at a globe — Stories Across Borders"
                className="h-full w-full object-cover"
              />
            </div>
          </aside>
        </section>
      </main>

      <section className="container py-14">
        <h2 className="mb-6 text-center text-2xl font-bold text-foreground md:text-3xl">
          A strong existing network of audiences
        </h2>
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-8 opacity-90">
          <img src="/lovable-uploads/314113b1-6ae0-4b31-951e-75b5f6888229.png" alt="Partner crest logo — Stories Across Borders" loading="lazy" className="h-16 w-auto object-contain" />
          <img src="/lovable-uploads/1caa928f-cae8-46bd-921d-18f83d205344.png" alt="AFD green leaf logo — Stories Across Borders" loading="lazy" className="h-10 w-auto object-contain" />
          <img src="/lovable-uploads/324a0220-59f6-493a-b676-92a98712a4f9.png" alt="CAPTIV Student Investing logo — Stories Across Borders" loading="lazy" className="h-12 w-auto object-contain" />
        </div>
      </section>
    </section>
  );
};

export default Hero;
