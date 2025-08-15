import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const Purpose = () => {
  useEffect(() => {
    document.title = "Purpose – Stories Across Borders";
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    const metaDesc = document.querySelector('meta[name="description"]');
    const content = "Discover our mission to promote global citizenship and inspire positive change through personal cross-cultural stories.";
    if (metaDesc) metaDesc.setAttribute("content", content);
    else {
      const m = document.createElement("meta");
      m.name = "description";
      m.content = content;
      document.head.appendChild(m);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="container flex items-center justify-between py-6 border-b">
        <Link to="/" className="text-2xl font-semibold text-primary">
          Stories Across Borders
        </Link>
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <Link to="/purpose" className="text-foreground font-semibold">Purpose</Link>
          <Link to="/how" className="hover:text-foreground transition-colors">How</Link>
          <Link to="/book-speaker" className="hover:text-foreground transition-colors">Book a speaker</Link>
          <Link to="/become-speaker" className="hover:text-foreground transition-colors">Become a speaker</Link>
          <Button variant="default" className="md:ml-2" asChild>
            <Link to="/discover-speakers">Discover speakers</Link>
          </Button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Our Purpose
          </h1>
          <div className="h-1.5 w-64 rounded-full bg-primary/70 mx-auto mb-8" />
          <p className="text-xl text-muted-foreground leading-relaxed">
            Transforming borders into bridges, one story at a time
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Stories Across Borders is a counter movement to polarization and the pressure on educational resources. We promote global citizenship and inspire positive change through personal stories from individuals with cross-cultural experiences.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe that sharing authentic, personal narratives can bridge cultural divides, foster empathy, and create a more interconnected world where diversity is celebrated as a strength.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -right-6 -top-6 -z-10 h-72 w-72 rounded-xl bg-primary/30 blur-2xl" />
            <Card className="relative overflow-hidden shadow-xl" style={{ boxShadow: "var(--shadow-elegant)" }}>
              <CardContent className="p-0">
                <img
                  src="/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png"
                  alt="Global connection through stories"
                  className="w-full h-80 object-cover"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Our Vision
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Global Citizenship</h3>
                <p className="text-muted-foreground">
                  Fostering a sense of global community where individuals understand their interconnectedness across borders and cultures.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Empathy & Understanding</h3>
                <p className="text-muted-foreground">
                  Building bridges of empathy through authentic storytelling that reveals our shared humanity despite our differences.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Positive Change</h3>
                <p className="text-muted-foreground">
                  Inspiring action and positive change by showing how individual stories can create ripple effects of understanding and compassion.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="container py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Why Stories Matter
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">
                Breaking Down Barriers
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                In an increasingly polarized world, personal stories have the unique power to humanize the "other" and reveal the universal experiences that connect us all. When we share our journeys across cultures, we break down stereotypes and build understanding.
              </p>
              <h3 className="text-2xl font-semibold text-foreground mb-4">
                Educational Impact
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Our speakers provide educational institutions with authentic, firsthand accounts of global experiences, complementing traditional curriculum with real-world perspectives that inspire students to think beyond their local communities.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">
                Community Building
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Through shared storytelling, we create communities of global citizens who are curious about the world, respectful of differences, and committed to building a more inclusive society.
              </p>
              <h3 className="text-2xl font-semibold text-foreground mb-4">
                Inspiring Action
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Stories don't just inform—they inspire. Our speakers motivate audiences to step outside their comfort zones, engage with different cultures, and become agents of positive change in their own communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="container py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Join Our Movement
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            Whether you have a story to share or want to bring inspiring speakers to your community, there's a place for you in our mission.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/become-speaker">Become a Speaker</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/book-speaker">Book a Speaker</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Purpose;
