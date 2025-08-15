import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "react-router-dom";

const BecomeSpeaker = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    age: "",
    currentLocation: "",
    nationality: "",
    languages: [] as string[],
    crossCulturalExperience: "",
    storyTheme: "",
    speakingExperience: "",
    audiencePreference: "",
    availability: "",
    motivation: "",
    additionalInfo: ""
  });

  useEffect(() => {
    document.title = "Become a Speaker – Stories Across Borders";
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    const metaDesc = document.querySelector('meta[name="description"]');
    const content = "Share your cross-cultural story and inspire others. Apply to become a speaker with Stories Across Borders.";
    if (metaDesc) metaDesc.setAttribute("content", content);
    else {
      const m = document.createElement("meta");
      m.name = "description";
      m.content = content;
      document.head.appendChild(m);
    }
  }, []);

  const handleLanguageChange = (language: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      languages: checked 
        ? [...prev.languages, language]
        : prev.languages.filter(l => l !== language)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Application submitted:", formData);
    alert("Thank you for your application! We'll review it and get back to you within 1-2 weeks.");
  };

  const availableLanguages = [
    "English", "Spanish", "French", "German", "Italian", "Portuguese", 
    "Dutch", "Arabic", "Mandarin", "Japanese", "Korean", "Hindi", 
    "Russian", "Polish", "Turkish", "Other"
  ];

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
          <Link to="/book-speaker" className="hover:text-foreground transition-colors">Book a speaker</Link>
          <Link to="/become-speaker" className="text-foreground font-semibold">Become a speaker</Link>
          <Button variant="default" className="md:ml-2" asChild>
            <Link to="/discover-speakers">Discover speakers</Link>
          </Button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Become a Speaker
          </h1>
          <div className="h-1.5 w-64 rounded-full bg-primary/70 mx-auto mb-8" />
          <p className="text-xl text-muted-foreground leading-relaxed">
            Share your cross-cultural journey and inspire global understanding
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Why Become a Speaker?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Make an Impact</h3>
                <p className="text-muted-foreground">
                  Your story can inspire others to embrace diversity, overcome challenges, and pursue their dreams across cultural boundaries.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Join a Community</h3>
                <p className="text-muted-foreground">
                  Connect with like-minded global citizens who share your passion for cross-cultural understanding and positive change.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Develop Skills</h3>
                <p className="text-muted-foreground">
                  Enhance your communication and presentation skills while sharing your authentic experiences with diverse audiences.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            What Our Speakers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-muted-foreground italic mb-4">
                      "Sharing my story of immigrating from Syria to Belgium has been incredibly rewarding. Seeing students' perspectives change and their curiosity about other cultures grow makes every presentation worthwhile."
                    </p>
                    <p className="font-semibold text-foreground">Sarah M.</p>
                    <p className="text-sm text-muted-foreground">Speaker since 2022</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-muted-foreground italic mb-4">
                      "As someone who studied in five different countries, I love inspiring young people to step out of their comfort zones. The Stories Across Borders community has given me a platform to make a real difference."
                    </p>
                    <p className="font-semibold text-foreground">James K.</p>
                    <p className="text-sm text-muted-foreground">Speaker since 2021</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Speaker Requirements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center">
                  <svg className="w-6 h-6 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  What We Look For
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                    Authentic cross-cultural experiences to share
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                    Enthusiasm for promoting global understanding
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                    Willingness to engage with diverse audiences
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                    Commitment to our mission and values
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center">
                  <svg className="w-6 h-6 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Good to Know
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                    No professional speaking experience required
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                    We provide training and ongoing support
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                    Flexible scheduling based on your availability
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                    All speaking opportunities are voluntary
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-center">Speaker Application Form</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => setFormData(prev => ({...prev, firstName: e.target.value}))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => setFormData(prev => ({...prev, lastName: e.target.value}))}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({...prev, phone: e.target.value}))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age Range</Label>
                    <Select onValueChange={(value) => setFormData(prev => ({...prev, age: value}))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select age range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="18-25">18-25</SelectItem>
                        <SelectItem value="26-35">26-35</SelectItem>
                        <SelectItem value="36-45">36-45</SelectItem>
                        <SelectItem value="46-55">46-55</SelectItem>
                        <SelectItem value="56+">56+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="currentLocation">Current Location *</Label>
                    <Input
                      id="currentLocation"
                      value={formData.currentLocation}
                      onChange={(e) => setFormData(prev => ({...prev, currentLocation: e.target.value}))}
                      placeholder="City, Country"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nationality">Nationality</Label>
                    <Input
                      id="nationality"
                      value={formData.nationality}
                      onChange={(e) => setFormData(prev => ({...prev, nationality: e.target.value}))}
                    />
                  </div>
                </div>

                {/* Languages */}
                <div className="space-y-4">
                  <Label>Languages You Can Present In *</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {availableLanguages.map((language) => (
                      <div key={language} className="flex items-center space-x-2">
                        <Checkbox
                          id={language}
                          checked={formData.languages.includes(language)}
                          onCheckedChange={(checked) => handleLanguageChange(language, checked as boolean)}
                        />
                        <Label htmlFor={language} className="text-sm">{language}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cross-Cultural Experience */}
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Your Cross-Cultural Experience</h3>
                  
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="crossCulturalExperience">Tell us about your cross-cultural experiences *</Label>
                      <Textarea
                        id="crossCulturalExperience"
                        value={formData.crossCulturalExperience}
                        onChange={(e) => setFormData(prev => ({...prev, crossCulturalExperience: e.target.value}))}
                        placeholder="Describe your experiences living, working, or studying in different countries or cultures..."
                        rows={5}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="storyTheme">What is the main theme of your story? *</Label>
                      <Textarea
                        id="storyTheme"
                        value={formData.storyTheme}
                        onChange={(e) => setFormData(prev => ({...prev, storyTheme: e.target.value}))}
                        placeholder="Migration, study abroad, international career, cultural integration, overcoming challenges, etc."
                        rows={3}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Speaking Preferences */}
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Speaking Preferences</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-2">
                      <Label htmlFor="speakingExperience">Previous Speaking Experience</Label>
                      <Select onValueChange={(value) => setFormData(prev => ({...prev, speakingExperience: value}))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select experience level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">No previous experience</SelectItem>
                          <SelectItem value="some">Some informal speaking</SelectItem>
                          <SelectItem value="moderate">Moderate experience</SelectItem>
                          <SelectItem value="experienced">Very experienced</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="audiencePreference">Preferred Audience Type</Label>
                      <Select onValueChange={(value) => setFormData(prev => ({...prev, audiencePreference: value}))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select preference" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="high-school">High School Students</SelectItem>
                          <SelectItem value="university">University Students</SelectItem>
                          <SelectItem value="professionals">Professionals</SelectItem>
                          <SelectItem value="community">Community Groups</SelectItem>
                          <SelectItem value="any">Any Audience</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    <Label htmlFor="availability">Your Availability</Label>
                    <Textarea
                      id="availability"
                      value={formData.availability}
                      onChange={(e) => setFormData(prev => ({...prev, availability: e.target.value}))}
                      placeholder="When are you generally available? Any limitations or preferences?"
                      rows={3}
                    />
                  </div>
                </div>

                {/* Motivation */}
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Final Questions</h3>
                  
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="motivation">Why do you want to become a speaker with Stories Across Borders? *</Label>
                      <Textarea
                        id="motivation"
                        value={formData.motivation}
                        onChange={(e) => setFormData(prev => ({...prev, motivation: e.target.value}))}
                        placeholder="Share your motivation and what you hope to achieve..."
                        rows={4}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="additionalInfo">Additional Information</Label>
                      <Textarea
                        id="additionalInfo"
                        value={formData.additionalInfo}
                        onChange={(e) => setFormData(prev => ({...prev, additionalInfo: e.target.value}))}
                        placeholder="Anything else you'd like us to know?"
                        rows={3}
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-6 text-center">
                  <Button type="submit" size="lg" className="w-full md:w-auto">
                    Submit Application
                  </Button>
                  <p className="text-sm text-muted-foreground mt-3">
                    We'll review your application and get back to you within 1-2 weeks.
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Next Steps */}
      <section className="container py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            What Happens Next?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Application Review</h3>
              <p className="text-muted-foreground text-sm">
                Our team reviews your application and story to ensure a good fit with our mission.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Interview & Training</h3>
              <p className="text-muted-foreground text-sm">
                If selected, we'll conduct a brief interview and provide speaker training and resources.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Start Speaking</h3>
              <p className="text-muted-foreground text-sm">
                Join our speaker network and begin sharing your story with audiences around the world.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BecomeSpeaker;
