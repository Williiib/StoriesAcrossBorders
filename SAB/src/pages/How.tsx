import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

const How = () => {
  useEffect(() => {
    document.title = "How It Works – Stories Across Borders";
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    const metaDesc = document.querySelector('meta[name="description"]');
    const content = "Learn how our platform connects global storytellers with audiences to promote cross-cultural understanding.";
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
          <Link to="/purpose" className="hover:text-foreground transition-colors">Purpose</Link>
          <Link to="/how" className="text-foreground font-semibold">How</Link>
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
            How It Works
          </h1>
          <div className="h-1.5 w-64 rounded-full bg-primary/70 mx-auto mb-8" />
          <p className="text-xl text-muted-foreground leading-relaxed">
            Connecting global storytellers with curious audiences worldwide
          </p>
        </div>
      </section>

      {/* Two Column Overview */}
      <section className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* For Audiences */}
          <div>
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-foreground">For Audiences</h2>
            </div>
            
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mr-3">1</span>
                    Explore Our Speakers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Browse our diverse community of speakers with cross-cultural experiences. Filter by topics, languages, or regions of expertise.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mr-3">2</span>
                    Request a Speaker
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Submit a booking request at least two months in advance. Provide details about your event, audience, and preferred speakers.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mr-3">3</span>
                    Host an Inspiring Session
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Welcome your speaker and provide a platform for authentic storytelling that will inspire and educate your audience.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8">
              <Button size="lg" className="w-full" asChild>
                <Link to="/book-speaker">Book a Speaker</Link>
              </Button>
            </div>
          </div>

          {/* For Speakers */}
          <div>
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-foreground">For Speakers</h2>
            </div>
            
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mr-3">1</span>
                    Share Your Story
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Apply to become a speaker by sharing your cross-cultural experiences. No professional speaking experience required—just an authentic story.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mr-3">2</span>
                    Join Our Community
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Once approved, you'll join our global network of speakers and receive training and support to help you share your story effectively.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mr-3">3</span>
                    Inspire Others
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Present to schools, universities, organizations, and communities. Make a meaningful impact by sharing your unique perspective.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8">
              <Button size="lg" variant="outline" className="w-full" asChild>
                <Link to="/become-speaker">Become a Speaker</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Types of Stories Section */}
      <section className="container py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            What Stories Do We Share?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Migration Journeys</h3>
                <p className="text-muted-foreground">
                  Personal experiences of moving across borders, adapting to new cultures, and finding home in unfamiliar places.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m8 0H8m8 0v6a2 2 0 01-2 2H10a2 2 0 01-2-2V6" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Work & Study Abroad</h3>
                <p className="text-muted-foreground">
                  Stories of professional and educational experiences in different countries, cultural exchanges, and career transformations.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Cross-Cultural Relationships</h3>
                <p className="text-muted-foreground">
                  Experiences of love, friendship, and family across cultural boundaries, navigating differences and finding common ground.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Innovation & Entrepreneurship</h3>
                <p className="text-muted-foreground">
                  Stories of starting businesses, creating solutions, and driving innovation across different cultural and economic contexts.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Overcoming Challenges</h3>
                <p className="text-muted-foreground">
                  Inspiring stories of resilience, overcoming adversity, and finding strength through cultural transitions and challenges.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Cultural Bridge-Building</h3>
                <p className="text-muted-foreground">
                  Experiences of facilitating understanding between different communities, cultures, and perspectives.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Our Process Timeline
          </h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary/20" />
            
            <div className="space-y-12">
              <div className="flex items-center">
                <div className="flex-1 text-right pr-8">
                  <h3 className="text-xl font-semibold text-foreground mb-2">Initial Contact</h3>
                  <p className="text-muted-foreground">
                    Submit your request or application through our online forms
                  </p>
                </div>
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold z-10">
                  1
                </div>
                <div className="flex-1 pl-8" />
              </div>

              <div className="flex items-center">
                <div className="flex-1 pr-8" />
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold z-10">
                  2
                </div>
                <div className="flex-1 text-left pl-8">
                  <h3 className="text-xl font-semibold text-foreground mb-2">Review & Matching</h3>
                  <p className="text-muted-foreground">
                    We review applications and match speakers with appropriate audiences
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="flex-1 text-right pr-8">
                  <h3 className="text-xl font-semibold text-foreground mb-2">Preparation & Coordination</h3>
                  <p className="text-muted-foreground">
                    Final arrangements, technical setup, and content preparation
                  </p>
                </div>
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold z-10">
                  3
                </div>
                <div className="flex-1 pl-8" />
              </div>

              <div className="flex items-center">
                <div className="flex-1 pr-8" />
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold z-10">
                  4
                </div>
                <div className="flex-1 text-left pl-8">
                  <h3 className="text-xl font-semibold text-foreground mb-2">Story Sharing</h3>
                  <p className="text-muted-foreground">
                    The speaker shares their story with your audience
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="container py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            Whether you want to share your story or bring inspiring speakers to your community, we're here to help make it happen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/discover-speakers">Discover Speakers</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/become-speaker">Share Your Story</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default How;
