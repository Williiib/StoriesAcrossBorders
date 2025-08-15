import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

interface Speaker {
  id: number;
  name: string;
  country: string;
  currentLocation: string;
  image: string;
  story: string;
  topics: string[];
  languages: string[];
  experience: string;
  featured: boolean;
}

// Real speaker data from Stories Across Borders
const speakers: Speaker[] = [
  {
    id: 1,
    name: "Abdi, Bashir",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Long-distance runner, Marathon Silver Medal Olympics 2024",
    topics: ["Sports", "Olympics"],
    languages: ["Dutch", "English", "French"],
    experience: "Professional athletics, Olympic competition",
    featured: true
  },
  {
    id: 2,
    name: "Accoe, Björn",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Founder Idee Kids vzw, Author 'Wij Tijd'",
    topics: ["Entrepreneur", "People Development"],
    languages: ["Dutch", "English", "French"],
    experience: "Social entrepreneurship, Youth development",
    featured: false
  },
  {
    id: 3,
    name: "Al Hilou, Hassan",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Founder & Innovation Director CAPITAL vzw",
    topics: ["Entrepreneur", "Author"],
    languages: ["Dutch", "English", "Arabic"],
    experience: "Social entrepreneurship, Innovation management",
    featured: true
  },
  {
    id: 4,
    name: "Asei Dantoni Nkoué, Steven",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Former Professor at The Hague University & Avans University",
    topics: ["Entrepreneur", "Ubuntu Philosophy"],
    languages: ["Dutch", "English", "French"],
    experience: "Academic leadership, Philosophy",
    featured: false
  },
  {
    id: 5,
    name: "Baert, Karen",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Co-founder & CEO Ammobia, Ex-Bain",
    topics: ["Entrepreneur", "Green ammonia"],
    languages: ["Dutch", "English", "French"],
    experience: "Green technology, Consulting",
    featured: false
  },
  {
    id: 6,
    name: "Baert, Thomas",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Founder & President CFL Flooring, Co-owner Lamett Europe",
    topics: ["Entrepreneur", "Business"],
    languages: ["Dutch", "English", "French"],
    experience: "Business leadership, Manufacturing",
    featured: false
  },
  {
    id: 7,
    name: "Buyse, Bart",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Founder & CEO IzyCoffee",
    topics: ["Entrepreneur", "Coffee industry"],
    languages: ["Dutch", "English", "French"],
    experience: "Food industry, Business development",
    featured: false
  },
  {
    id: 8,
    name: "Buyse, Steven",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Managing Partner CVC Capital Partners",
    topics: ["Managing Partner", "Private Equity"],
    languages: ["Dutch", "English", "French"],
    experience: "Private equity, Investment management",
    featured: false
  },
  {
    id: 9,
    name: "Brossé, Dirk",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Renowned conductor and composer, The Chamber Orchestra of Philadelphia",
    topics: ["Composer & Conductor", "Artistic Director"],
    languages: ["Dutch", "English", "French"],
    experience: "Classical music, Orchestra leadership",
    featured: true
  },
  {
    id: 10,
    name: "Bouten, Pieterjan",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Founder Entourage (Venture Studio), Co-founder Wintercircus",
    topics: ["Entrepreneur", "VC Fund"],
    languages: ["Dutch", "English", "French"],
    experience: "Venture capital, Startup development",
    featured: false
  },
  {
    id: 11,
    name: "Bouckaert, Yelena",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Mast. in Management Student at INSEAD, Intern Close The Gap Kenya",
    topics: ["Impact start-up", "Africa"],
    languages: ["Dutch", "English", "French"],
    experience: "Social impact, International development",
    featured: false
  },
  {
    id: 12,
    name: "Casselman, Michel",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "General Manager PMV (Participatiemaatschappij Vlaanderen)",
    topics: ["Investment", "Entrepreneurship"],
    languages: ["Dutch", "English", "French"],
    experience: "Public investment, Economic development",
    featured: false
  },
  {
    id: 13,
    name: "Chen, Tom",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Director CFL Flooring, Ex – Roland Berger",
    topics: ["Business Development", "Finance"],
    languages: ["Dutch", "English", "Chinese"],
    experience: "Business strategy, International markets",
    featured: false
  },
  {
    id: 14,
    name: "Coppens, Pascal",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "International Keynote Speaker, China Expert & Author",
    topics: ["Author", "China Expert"],
    languages: ["Dutch", "English", "Chinese"],
    experience: "Public speaking, China business",
    featured: true
  },
  {
    id: 15,
    name: "De Busscher, Lucien",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Senior Partner at EY Consulting, Board Member FilmFest Gent",
    topics: ["Consulting", "Board Member"],
    languages: ["Dutch", "English", "French"],
    experience: "Management consulting, Cultural leadership",
    featured: false
  },
  {
    id: 16,
    name: "Decaluwé, Carl",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Governor Province West Flanders, Board Member College of Europe",
    topics: ["Governor", "Board Member"],
    languages: ["Dutch", "English", "French"],
    experience: "Public administration, European affairs",
    featured: false
  },
  {
    id: 17,
    name: "De Clerck, Gregory",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "CEO Dovesco",
    topics: ["CEO", "Private Equity"],
    languages: ["Dutch", "English", "French"],
    experience: "Corporate leadership, Investment",
    featured: false
  },
  {
    id: 18,
    name: "De Haen, Robine",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Associate Consultant Bain & Company, Ex-President Belgian Leadership Project",
    topics: ["Consulting", "Entrepreneur"],
    languages: ["Dutch", "English", "French"],
    experience: "Management consulting, Leadership development",
    featured: false
  },
  {
    id: 19,
    name: "Derde, Chris",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Managing Director & Founder Fortech, Managing Director & Founder Hirundo",
    topics: ["Entrepreneur", "Wind Energy"],
    languages: ["Dutch", "English", "French"],
    experience: "Renewable energy, Technology",
    featured: false
  },
  {
    id: 20,
    name: "De Schaut, Jonas",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Head of Marketing at Mbrella, Master's degree in Law",
    topics: ["Marketing", "Polyglot"],
    languages: ["Dutch", "English", "French", "Spanish"],
    experience: "Marketing, Legal background",
    featured: false
  },
  {
    id: 21,
    name: "De Wolf, Jo",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "CEO Montea, Lecturer KU Leuven",
    topics: ["CEO", "Real Estate"],
    languages: ["Dutch", "English", "French"],
    experience: "Real estate, Academic teaching",
    featured: false
  },
  {
    id: 22,
    name: "Dos Santos Sebastiao, Graciano",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Founder & CEO Kleurrijk Entertainment",
    topics: ["Entrepreneur", "Singer"],
    languages: ["Dutch", "English", "Portuguese"],
    experience: "Entertainment industry, Music",
    featured: false
  },
  {
    id: 23,
    name: "Heirbrandt, Johan",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Partner & Co-founder Integra",
    topics: ["Entrepreneur", "Partner"],
    languages: ["Dutch", "English", "French"],
    experience: "Business partnerships, Integration",
    featured: false
  },
  {
    id: 24,
    name: "Heuninck, Wim",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Managing Director Collegium Vocale Gent, Founding Board Member Hotelspeaker",
    topics: ["Entrepreneur", "Board Member"],
    languages: ["Dutch", "English", "French"],
    experience: "Cultural management, Hospitality",
    featured: false
  },
  {
    id: 25,
    name: "Holvoet, David",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Owner & Director Treecraft, Managing Director Wood Tiger Shanghai",
    topics: ["Serial Entrepreneur", "Self-made"],
    languages: ["Dutch", "English", "Chinese"],
    experience: "International business, Manufacturing",
    featured: false
  },
  {
    id: 26,
    name: "Huyssen, Sven",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "COO Enabel",
    topics: ["COO", "International Cooperation"],
    languages: ["Dutch", "English", "French"],
    experience: "Development cooperation, Operations",
    featured: false
  },
  {
    id: 27,
    name: "Jiang, Jun",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Company Owner, China Connect Belgium",
    topics: ["Entrepreneur", "Cultural Exchange"],
    languages: ["Dutch", "English", "Chinese"],
    experience: "Cross-cultural business, International relations",
    featured: false
  },
  {
    id: 28,
    name: "Kamuntu, Ben",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Winner Price Solidare Hub Enabel 2024 & European Price of Congolese Literature",
    topics: ["Entrepreneur", "Slam Poetry"],
    languages: ["Dutch", "French", "Lingala"],
    experience: "Literature, Social entrepreneurship",
    featured: false
  },
  {
    id: 29,
    name: "Lafrarchi, Naïma",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "D&I and Belonging Consultant, Ex-Member Flemish Education Council",
    topics: ["Entrepreneur", "D&I"],
    languages: ["Dutch", "English", "Arabic"],
    experience: "Diversity & inclusion, Education policy",
    featured: false
  },
  {
    id: 30,
    name: "Lobo, Cindy",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Founder Trailblazing Leadership, Writer 'Het Medicijn'",
    topics: ["Entrepreneur", "Writer"],
    languages: ["Dutch", "English", "Spanish"],
    experience: "Leadership development, Writing",
    featured: false
  },
  {
    id: 31,
    name: "Nuyttens, An",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "President GBU's Silica and Special Chem Solvay",
    topics: ["Entrepreneur", "Events"],
    languages: ["Dutch", "English", "French"],
    experience: "Chemical industry, Business leadership",
    featured: false
  },
  {
    id: 32,
    name: "Peng, Dange",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Founder New Horizons",
    topics: ["Entrepreneur", "Events"],
    languages: ["Dutch", "English", "Chinese"],
    experience: "Event management, International business",
    featured: false
  },
  {
    id: 33,
    name: "Thorrez, Sander",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Learning and development researcher at Itec, Ex-Community Manager EdTech Station",
    topics: ["Researcher", "EdTech"],
    languages: ["Dutch", "English", "French"],
    experience: "Educational technology, Research",
    featured: false
  },
  {
    id: 34,
    name: "Van Cauwenberghe, Hannes",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Founder LongDragon School, Ex-Kearney",
    topics: ["Entrepreneur", "EdTech"],
    languages: ["Dutch", "English", "Chinese"],
    experience: "Education, Consulting",
    featured: false
  },
  {
    id: 35,
    name: "Vyncke, Dirk",
    country: "Belgium",
    currentLocation: "Belgium",
    image: "/lovable-uploads/590680a1-796d-4067-bfdc-592e10ee90a7.png",
    story: "Former CEO Family Business Vyncke",
    topics: ["Entrepreneur", "Family Business"],
    languages: ["Dutch", "English", "French"],
    experience: "Family business leadership, Corporate succession",
    featured: false
  }
];

const DiscoverSpeakers = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("all");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedLanguage, setSelectedLanguage] = useState("all");

  useEffect(() => {
    document.title = "Discover Speakers – Stories Across Borders";
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  // Get all unique topics, regions, and languages
  const allTopics = Array.from(new Set(speakers.flatMap(speaker => speaker.topics)));
  const allRegions = Array.from(new Set(speakers.map(speaker => speaker.currentLocation)));
  const allLanguages = Array.from(new Set(speakers.flatMap(speaker => speaker.languages)));

  // Filter speakers based on search and filters
  const filteredSpeakers = speakers.filter(speaker => {
    if (!speaker || !speaker.name) return false;
    
    const matchesSearch = speaker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         speaker.story.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTopic = selectedTopic === "all" || speaker.topics.includes(selectedTopic);
    const matchesRegion = selectedRegion === "all" || speaker.currentLocation === selectedRegion;
    const matchesLanguage = selectedLanguage === "all" || speaker.languages.includes(selectedLanguage);
    
    return matchesSearch && matchesTopic && matchesRegion && matchesLanguage;
  });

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
          <Link to="/become-speaker" className="hover:text-foreground transition-colors">Become a speaker</Link>
          <span className="md:ml-2 text-foreground font-semibold">Discover speakers</span>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Discover Speakers
          </h1>
          <div className="h-1.5 w-64 rounded-full bg-primary/70 mx-auto mb-8" />
          <p className="text-xl text-muted-foreground leading-relaxed mb-12">
            Meet our diverse community of storytellers from around the world. Each speaker brings unique perspectives and experiences to share with your audience.
          </p>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="container mb-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Input
              placeholder="Search speakers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
            
            <Select value={selectedTopic} onValueChange={setSelectedTopic}>
              <SelectTrigger>
                <SelectValue placeholder="All Topics" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Topics</SelectItem>
                {allTopics.map(topic => (
                  <SelectItem key={topic} value={topic}>{topic}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger>
                <SelectValue placeholder="All Regions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                {allRegions.map(region => (
                  <SelectItem key={region} value={region}>{region}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
              <SelectTrigger>
                <SelectValue placeholder="All Languages" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Languages</SelectItem>
                {allLanguages.map(language => (
                  <SelectItem key={language} value={language}>{language}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <p className="text-sm text-muted-foreground mb-8">
            Showing {filteredSpeakers.length} of {speakers.length} speakers
          </p>
        </div>
      </section>

      {/* Speakers Grid */}
      <section className="container pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSpeakers.map((speaker) => (
              <Card key={speaker.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="w-full h-48 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg mb-4 flex items-center justify-center">
                    <img 
                      src={speaker.image} 
                      alt={speaker.name}
                      className="w-24 h-24 rounded-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-xl">{speaker.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{speaker.currentLocation}</p>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-sm leading-relaxed line-clamp-3">{speaker.story}</p>
                  
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-2">Topics</p>
                    <div className="flex flex-wrap gap-1">
                      {speaker.topics.slice(0, 3).map((topic, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                      {speaker.topics.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{speaker.topics.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-1">Languages</p>
                    <p className="text-sm">{speaker.languages.join(", ")}</p>
                  </div>
                </CardContent>
                

              </Card>
            ))}
          </div>
          
          {filteredSpeakers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground mb-4">No speakers found matching your criteria.</p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm("");
                  setSelectedTopic("all");
                  setSelectedRegion("all");
                  setSelectedLanguage("all");
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-primary/5 py-20">
        <div className="container text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Ready to Book a Speaker?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Connect with one of our speakers to bring powerful stories and insights to your event or organization.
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

export default DiscoverSpeakers;