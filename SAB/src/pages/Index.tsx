import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "react-router-dom";

const Index = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "Stories Across Borders – Global Life Stories";
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    const metaDesc = document.querySelector('meta[name="description"]');
    const content =
      "Hear life stories from global citizens. Stories Across Borders promotes global citizenship by sharing personal cross-cultural experiences.";
    if (metaDesc) metaDesc.setAttribute("content", content);
    else {
      const m = document.createElement("meta");
      m.name = "description";
      m.content = content;
      document.head.appendChild(m);
    }
    const linkCanonical = document.querySelector('link[rel="canonical"]');
    const href = window.location.href;
    if (linkCanonical) linkCanonical.setAttribute("href", href);
    else {
      const l = document.createElement("link");
      l.setAttribute("rel", "canonical");
      l.setAttribute("href", href);
      document.head.appendChild(l);
    }
  }, []);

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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="container flex items-center justify-between py-6">
        <Link to="/" className="text-2xl font-semibold text-primary">
          Stories Across Borders
        </Link>
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <span className="text-foreground font-semibold">Home</span>
          <Link to="/purpose" className="hover:text-foreground transition-colors">Purpose</Link>
          <Link to="/how" className="hover:text-foreground transition-colors">How</Link>
          <Link to="/book-speaker" className="hover:text-foreground transition-colors">Book a speaker</Link>
          <Link to="/become-speaker" className="hover:text-foreground transition-colors">Become a speaker</Link>
          <Button variant="default" className="md:ml-2" asChild>
            <Link to="/discover-speakers">Discover speakers</Link>
          </Button>
        </nav>
      </header>

      {/* Hero Section */}
      <section aria-label="Stories Across Borders hero" className="relative">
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
                <span className="block">Stories Across Borders</span>
              </h1>
              <h2 className="text-2xl font-medium leading-tight text-foreground mt-4 sm:text-3xl lg:text-4xl">
                <span className="block">Be curious. Be inspired.</span>
                <span className="block mt-2">Hear the life stories of global citizens.</span>
              </h2>
              <div className="mt-5 h-1.5 w-64 rounded-full bg-primary/70" aria-hidden />

              <div className="mt-8 flex items-center gap-4">
                <Button size="lg" asChild>
                  <Link to="/book-speaker">BOOK A SPEAKER</Link>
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
      </section>

      {/* Why Section */}
      <section className="container py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-6 text-center">
            Why was Stories Across Borders created?
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-center mb-8">
            Stories Across Borders is a non-profit organisation, established to function as a counter movement for the increasing polarisation in society and the high pressure on educational resources. The goal is to promote global citizenship and inspire positive change via sharing personal stories by individuals with cross-cultural experiences.
          </p>
          
          {/* Moving Partners Carousel */}
          <div className="mb-8 overflow-hidden">
            <div className="flex animate-scroll-left space-x-8 py-4">
              <img src="/lovable-uploads/314113b1-6ae0-4b31-951e-75b5f6888229.png" alt="Partner crest logo — Stories Across Borders" loading="lazy" className="h-16 w-auto object-contain flex-shrink-0" />
              <img src="/lovable-uploads/1caa928f-cae8-46bd-921d-18f83d205344.png" alt="AFD green leaf logo — Stories Across Borders" loading="lazy" className="h-16 w-auto object-contain flex-shrink-0" />
              <img src="/lovable-uploads/324a0220-59f6-493a-b676-92a98712a4f9.png" alt="CAPTIV Student Investing logo — Stories Across Borders" loading="lazy" className="h-16 w-auto object-contain flex-shrink-0" />
              {/* Duplicate logos for seamless loop */}
              <img src="/lovable-uploads/314113b1-6ae0-4b31-951e-75b5f6888229.png" alt="Partner crest logo — Stories Across Borders" loading="lazy" className="h-16 w-auto object-contain flex-shrink-0" />
              <img src="/lovable-uploads/1caa928f-cae8-46bd-921d-18f83d205344.png" alt="AFD green leaf logo — Stories Across Borders" loading="lazy" className="h-16 w-auto object-contain flex-shrink-0" />
              <img src="/lovable-uploads/324a0220-59f6-493a-b676-92a98712a4f9.png" alt="CAPTIV Student Investing logo — Stories Across Borders" loading="lazy" className="h-16 w-auto object-contain flex-shrink-0" />
              <img src="/lovable-uploads/314113b1-6ae0-4b31-951e-75b5f6888229.png" alt="Partner crest logo — Stories Across Borders" loading="lazy" className="h-16 w-auto object-contain flex-shrink-0" />
              <img src="/lovable-uploads/1caa928f-cae8-46bd-921d-18f83d205344.png" alt="AFD green leaf logo — Stories Across Borders" loading="lazy" className="h-16 w-auto object-contain flex-shrink-0" />
              <img src="/lovable-uploads/324a0220-59f6-493a-b676-92a98712a4f9.png" alt="CAPTIV Student Investing logo — Stories Across Borders" loading="lazy" className="h-16 w-auto object-contain flex-shrink-0" />
            </div>
          </div>
          
          <div className="text-center">
            <Button variant="outline" asChild>
              <Link to="/purpose">Discover our purpose</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How Section */}
      <section className="bg-primary/5 py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
              How does it work?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">As an Audience</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Book and welcome a speaker from the Stories Across Borders community. Be ready to be inspired!
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">As a Speaker</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Share your inspiring life story with audiences such as schools, service clubs and other organisations. Experiences in entrepreneurship, sports, culture and others are all inspiring!
                  </p>
                </CardContent>
              </Card>
            </div>
            <div className="text-center">
              <Button variant="outline" asChild>
                <Link to="/how">Discover 'how'</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="container py-20">
        <div className="max-w-4xl mx-auto text-center">
          <blockquote className="text-2xl font-medium text-foreground mb-4 italic">
            "We are citizens of the world. The tragedy of our time is that we do not know this."
          </blockquote>
          <cite className="text-lg text-muted-foreground">Woodrow Wilson, 1919</cite>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-primary/5 py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
              Frequently Asked Questions
            </h2>
            
            {/* General FAQ */}
            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-foreground mb-6">General FAQ's</h3>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="global-citizenship">
                  <AccordionTrigger className="text-left">What is global citizenship, and why is it important?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground leading-relaxed">
                      A global citizen nurtures a second voice—one that refrains from making quick judgments and instead encourages critical thinking and questioning in the pursuit of truth. By fostering empathy, curiosity, and a deeper understanding of cultural diversity, global citizens help address today's complex global challenges and inspire positive change.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Speaker Related FAQ */}
            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Speaker related FAQ's</h3>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="story-types">
                  <AccordionTrigger className="text-left">What type of stories can be shared?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground leading-relaxed">
                      Stories about cross-cultural collaboration, overcoming challenges, personal growth, or lessons learned from global experiences are ideal.
                    </p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="speaker-languages">
                  <AccordionTrigger className="text-left">What languages can the speaker use?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground leading-relaxed">
                      As a speaker, you can speak Dutch, French, German or English depending on the preference of the audience. Audiences will be informed about the languages that you are comfortable presenting in and they can indicate their preference(s).
                    </p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="speaker-compensation">
                  <AccordionTrigger className="text-left">Will the speaker receive a compensation?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground leading-relaxed">
                      This initiative is primarily voluntary and focuses on giving back to society. Therefore, speakers won't receive a financial compensation.
                    </p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="who-can-become">
                  <AccordionTrigger className="text-left">Who can become a speaker?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground leading-relaxed">
                      Anyone with a cross-cultural story to share – whether through work or life experience. No professional speaking experience is required. Personal values should align with values of Stories Across Borders.
                    </p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="session-locations">
                  <AccordionTrigger className="text-left">Where do the speaking sessions take place?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground leading-relaxed">
                      Currently, sessions are in-person, focusing on Belgium, at schools, service clubs or other organisations. As a speaker, you can indicate your availability and preferred regions. You decide which request you want to fulfil.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Audience Related FAQ */}
            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Audience related FAQ's</h3>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="direct-communication">
                  <AccordionTrigger className="text-left">Is direct communication with the speaker possible before the session?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground leading-relaxed">
                      No, Stories Across Borders manages all communication with the speaker in advance. We handle the selection of the right speaker, scheduling, and follow-up to ensure a smooth process for both audience and speaker. In this way, Stories Across Borders serves as the bridge connecting the two.
                    </p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="booking-process">
                  <AccordionTrigger className="text-left">What does the booking process look like?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground leading-relaxed">
                      We recommend requesting a speaker at least two months in advance. When submitting your request, please include a shortlist of up to five preferred speakers from the Stories Across Borders community, along with a brief motivation and a one-page description of your organization. This information helps us make the best possible match.
                    </p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="booking-cost">
                  <AccordionTrigger className="text-left">How much does it cost to book a speaker?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground leading-relaxed">
                      Our model is inclusive and impact-oriented. Secondary schools, student organisations, and universities usually participate free of charge. Service clubs and similar organisations are warmly invited to make a donation in support of our mission.
                    </p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="audience-requirements">
                  <AccordionTrigger className="text-left">What does an audience need to provide?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground leading-relaxed">
                      The audience is responsible for arranging a suitable venue for the session. This could be a classroom, meeting room, or auditorium. In short, any space that allows participants to engage comfortably with the speaker and the story being shared.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </section>



      {/* Final CTA */}
      <section className="container py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Whether you want to book a speaker or share your own story, we're here to connect you with our global community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/book-speaker">Book a Speaker</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/become-speaker">Become a Speaker</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
