import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Users, Eye, Volume2, Clock } from "lucide-react";
import rumtekImage from "@/assets/rumtek-monastery.jpg";
import pemayangtseImage from "@/assets/pemayangtse-monastery.jpg";
import dubdiImage from "@/assets/dubdi-monastery.jpg";

const monasteries = [
  {
    id: 1,
    name: "Rumtek Monastery",
    location: "Gangtok, East Sikkim",
    founded: "1966",
    tradition: "Kagyu",
    description: "The largest monastery in Sikkim, also known as the Dharmachakra Centre. Famous for its golden stupas and rich collection of Buddhist art.",
    image: rumtekImage,
    highlights: ["Golden Stupas", "Black Hat Ceremony", "Ancient Relics"],
    visitingHours: "6:00 AM - 6:00 PM",
    languages: ["English", "Hindi", "Nepali", "Tibetan"],
  },
  {
    id: 2,
    name: "Pemayangtse Monastery",
    location: "Pelling, West Sikkim",
    founded: "1705",
    tradition: "Nyingma",
    description: "One of the oldest and most significant monasteries, meaning 'Perfect Sublime Lotus'. Known for its seven-tiered wooden sculpture.",
    image: pemayangtseImage,
    highlights: ["Wooden Sculpture", "Mountain Views", "Ancient Murals"],
    visitingHours: "7:00 AM - 5:00 PM",
    languages: ["English", "Hindi", "Lepcha", "Tibetan"],
  },
  {
    id: 3,
    name: "Dubdi Monastery",
    location: "Yuksom, West Sikkim",
    founded: "1701",
    tradition: "Nyingma",
    description: "The oldest monastery in Sikkim, meaning 'the retreat'. Built by Lhatsun Chempo, offering serene meditation spaces.",
    image: dubdiImage,
    highlights: ["Oldest Monastery", "Meditation Halls", "Historical Significance"],
    visitingHours: "6:30 AM - 5:30 PM", 
    languages: ["English", "Hindi", "Bhutia", "Tibetan"],
  },
];

const MonasteryProfiles = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold sacred-text mb-4">
            Sacred Monasteries
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore the spiritual heritage and architectural marvels of Sikkim's most revered monasteries
          </p>
          <div className="w-24 h-1 bg-gradient-sunset mx-auto mt-6" />
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {monasteries.map((monastery) => (
            <Card key={monastery.id} className="monastery-card group">
              <div className="relative overflow-hidden">
                <img
                  src={monastery.image}
                  alt={monastery.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-monastery-gold text-monastery-maroon">
                    {monastery.tradition}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="bg-prayer-cream/90">
                    Est. {monastery.founded}
                  </Badge>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-xl sacred-text mb-2">
                  {monastery.name}
                </CardTitle>
                <div className="flex items-center text-muted-foreground mb-3">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{monastery.location}</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {monastery.description}
                </p>

                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <Clock className="h-4 w-4 mr-2 text-monastery-gold" />
                    <span>{monastery.visitingHours}</span>
                  </div>
                  
                  <div className="flex items-center text-sm">
                    <Users className="h-4 w-4 mr-2 text-monastery-gold" />
                    <span>Guided tours available</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-sm blessing-text mb-2">Highlights</h4>
                  <div className="flex flex-wrap gap-1">
                    {monastery.highlights.map((highlight, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="text-xs border-monastery-saffron/30"
                      >
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-sm blessing-text mb-2">Audio Languages</h4>
                  <div className="flex flex-wrap gap-1">
                    {monastery.languages.map((language, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="text-xs bg-monastery-saffron/20"
                      >
                        {language}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button className="btn-prayer flex-1">
                    <Eye className="mr-2 h-4 w-4" />
                    360° View
                  </Button>
                  <Button variant="outline" className="hover:bg-monastery-saffron/10">
                    <Volume2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="btn-saffron">
            View All Monasteries
          </Button>
        </div>
      </div>
    </section>
  );
};

export default MonasteryProfiles;