import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Navigation, Mountain, Clock } from "lucide-react";
import { useState } from "react";

const monasteries = [
  { id: 1, name: "Rumtek Monastery", x: 65, y: 45, region: "East Sikkim", altitude: "1,547m" },
  { id: 2, name: "Pemayangtse Monastery", x: 25, y: 55, region: "West Sikkim", altitude: "2,085m" },
  { id: 3, name: "Dubdi Monastery", x: 20, y: 65, region: "West Sikkim", altitude: "2,130m" },
  { id: 4, name: "Tashiding Monastery", x: 35, y: 60, region: "West Sikkim", altitude: "1,465m" },
  { id: 5, name: "Enchey Monastery", x: 70, y: 40, region: "East Sikkim", altitude: "1,700m" },
];

const InteractiveMap = () => {
  const [selectedMonastery, setSelectedMonastery] = useState<typeof monasteries[0] | null>(null);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-monastery rounded-full mb-6 mandala-glow">
            <MapPin className="h-8 w-8 text-prayer-cream" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold sacred-text mb-4">
            Sacred Geography
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore the spiritual landscape of Sikkim. Discover monasteries nestled in the Himalayas, 
            each with its unique location and significance in the Buddhist tradition.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Map Section */}
            <div className="lg:col-span-2">
              <Card className="monastery-card">
                <CardHeader>
                  <CardTitle className="flex items-center sacred-text">
                    <Mountain className="mr-2 h-5 w-5 text-monastery-gold" />
                    Sikkim Monastery Map
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative bg-gradient-to-br from-himalayan-blue/20 to-monastery-saffron/10 rounded-lg overflow-hidden aspect-[4/3]">
                    {/* Mountain Backdrop */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-monastery-maroon/30 to-transparent" />
                      <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-prayer-cream/40 to-transparent" />
                    </div>

                    {/* Monastery Markers */}
                    {monasteries.map((monastery) => (
                      <button
                        key={monastery.id}
                        className={`absolute w-6 h-6 rounded-full border-2 transition-all duration-300 hover:scale-125 ${
                          selectedMonastery?.id === monastery.id
                            ? "bg-monastery-gold border-monastery-maroon scale-125 shadow-mandala"
                            : "bg-monastery-saffron border-prayer-cream hover:bg-monastery-gold"
                        }`}
                        style={{
                          left: `${monastery.x}%`,
                          top: `${monastery.y}%`,
                          transform: "translate(-50%, -50%)",
                        }}
                        onClick={() => setSelectedMonastery(monastery)}
                      >
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-monastery-maroon whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                          {monastery.name}
                        </div>
                      </button>
                    ))}

                    {/* Compass */}
                    <div className="absolute top-4 right-4 w-16 h-16 bg-prayer-cream/80 rounded-full border-2 border-monastery-gold/30 flex items-center justify-center">
                      <Navigation className="h-6 w-6 text-monastery-maroon" />
                    </div>

                    {/* Region Labels */}
                    <div className="absolute top-6 left-6 text-monastery-maroon font-semibold text-sm">
                      West Sikkim
                    </div>
                    <div className="absolute top-6 right-20 text-monastery-maroon font-semibold text-sm">
                      East Sikkim
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-4 text-sm text-muted-foreground">
                    <span>Click on markers to view monastery details</span>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-monastery-saffron rounded-full mr-2" />
                        <span>Monastery</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-monastery-gold rounded-full mr-2" />
                        <span>Selected</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Details Panel */}
            <div className="space-y-6">
              {selectedMonastery ? (
                <Card className="monastery-card">
                  <CardHeader>
                    <CardTitle className="text-lg sacred-text">
                      {selectedMonastery.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center text-sm">
                      <MapPin className="h-4 w-4 mr-2 text-monastery-gold" />
                      <span>{selectedMonastery.region}</span>
                    </div>
                    
                    <div className="flex items-center text-sm">
                      <Mountain className="h-4 w-4 mr-2 text-monastery-gold" />
                      <span>Altitude: {selectedMonastery.altitude}</span>
                    </div>

                    <div className="space-y-2">
                      <Badge className="bg-monastery-saffron/20 text-monastery-maroon">
                        Traditional Architecture
                      </Badge>
                      <Badge className="bg-himalayan-blue/20 text-monastery-maroon">
                        Mountain Views
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <Button className="w-full btn-prayer" size="sm">
                        View Details
                      </Button>
                      <Button variant="outline" className="w-full" size="sm">
                        Get Directions
                      </Button>
                    </div>

                    <div className="text-xs text-muted-foreground">
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        <span>Estimated visit: 2-3 hours</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="monastery-card">
                  <CardContent className="p-8 text-center">
                    <MapPin className="h-12 w-12 text-monastery-gold/40 mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Select a monastery on the map to view details
                    </p>
                  </CardContent>
                </Card>
              )}

              {/* Quick Stats */}
              <Card className="monastery-card">
                <CardHeader>
                  <CardTitle className="text-lg sacred-text">Quick Facts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Total Monasteries</span>
                    <span className="font-semibold text-monastery-maroon">5</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Oldest (Dubdi)</span>
                    <span className="font-semibold text-monastery-maroon">1701</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Highest Altitude</span>
                    <span className="font-semibold text-monastery-maroon">2,130m</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Buddhist Traditions</span>
                    <span className="font-semibold text-monastery-maroon">3</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveMap;