import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const BookSpeaker = () => {
  useEffect(() => {
    document.title = "Book a Speaker – Stories Across Borders";
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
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
          <Link to="/purpose" className="hover:text-foreground transition-colors">Purpose</Link>
          <Link to="/how" className="hover:text-foreground transition-colors">How</Link>
          <span className="md:ml-2 text-foreground font-semibold">Book a speaker</span>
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
            Book a Speaker
          </h1>
          <div className="h-1.5 w-64 rounded-full bg-primary/70 mx-auto mb-8" />
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>Discover the stories of global citizens.</p>
            <p className="text-2xl font-semibold text-foreground">Be inspired.</p>
            <p className="text-2xl font-semibold text-foreground">Now.</p>
            <p className="text-xl font-medium text-primary mt-8">Book. Listen. Transform.</p>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
            Requirements to Book a Speaker
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="text-lg">Age Requirement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">The audience must be 16 years or older</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="text-lg">Venue</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">You must be able to provide a suitable venue to host the event</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="text-lg">Organization</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">You must represent an officially recognised organisation (e.g. school, student organisation, service club, …)</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Discover Speakers Section */}
      <section className="bg-primary/5 py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Discover the Speakers
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Browse our inspiring community of speakers from diverse fields such as sports, culture, and business. 
              Each brings unique cross-cultural experiences and stories that spark curiosity and understanding. 
              Explore their profiles to discover the perfect match for your audience.
            </p>
            <Button size="lg" asChild>
              <Link to="/discover-speakers">Discover the Speakers</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="container py-20">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Book a Speaker */}
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Book a Speaker
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Send us an email (info@storiesacrossborders.org) to request an intake call and explore how we can inspire your audience.
              </p>
              <Button 
                size="lg" 
                onClick={() => window.location.href = 'mailto:info@storiesacrossborders.org'}
              >
                Contact Us
              </Button>
            </div>

            {/* Contact Info */}
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Contact Us
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  <strong className="text-foreground">Email:</strong><br />
                  info@storiesacrossborders.org
                </p>
                <p className="leading-relaxed">
                  We'll arrange an intake call to discuss your needs and find the perfect speaker for your audience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-primary/5 py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
              Frequently Asked Questions
            </h2>
            
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">
                    Is direct communication with the speaker possible before the session?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    No, Stories Across Borders manages all communication with the speaker in advance. We handle the selection of the right speaker, scheduling, and follow-up to ensure a smooth process for both audience and speaker. In this way, Stories Across Borders serves as the bridge connecting the two.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">
                    What does the booking process look like?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    We recommend requesting a speaker at least two months in advance. When submitting your request, please include a shortlist of up to five preferred speakers from the Stories Across Borders community, along with a brief motivation and a one-page description of your organization. This information helps us make the best possible match.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">
                    How much does it cost to book a speaker?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Our model is inclusive and impact-oriented. Secondary schools, student organizations, and universities usually participate free of charge. Service clubs and similar organizations are warmly invited to make a donation in support of our mission.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">
                    What does an audience need to provide?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    The audience is responsible for arranging a suitable venue for the session. This could be a classroom, meeting room, or auditorium—any space that allows participants to engage comfortably with the speaker and the story being shared.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Ready to Inspire Your Audience?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Connect with us today to start the conversation about bringing a Stories Across Borders speaker to your event.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => window.location.href = 'mailto:info@storiesacrossborders.org'}
            >
              Get Started
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/discover-speakers">Browse Speakers</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookSpeaker;