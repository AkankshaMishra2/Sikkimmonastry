import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Car, Plane, MapPin, Star, Clock, Users, Wifi } from "lucide-react";

const transportOptions = [
  {
    id: 1,
    type: "Helicopter Tour",
    route: "Gangtok → Rumtek → Pemayangtse",
    duration: "4 hours",
    price: "₹25,000",
    capacity: "6 passengers",
    features: ["Aerial views", "Professional guide", "Monastery stops"],
  },
  {
    id: 2,
    type: "Luxury Bus",
    route: "Siliguri → Gangtok → West Sikkim",
    duration: "2 days",
    price: "₹8,500",
    capacity: "20 passengers",
    features: ["AC comfort", "Monastery expert", "Meal included"],
  },
  {
    id: 3,
    type: "Private Car",
    route: "Customizable route",
    duration: "Flexible",
    price: "₹3,200/day",
    capacity: "4 passengers",
    features: ["Personal driver", "Flexible timing", "Local guide"],
  },
];

const accommodations = [
  {
    id: 1,
    name: "Monastery View Resort",
    location: "Gangtok",
    rating: 4.8,
    price: "₹12,000",
    type: "Luxury",
    amenities: ["Mountain view", "Spa", "Traditional cuisine", "WiFi"],
    proximity: "5 min to Rumtek",
  },
  {
    id: 2,
    name: "Heritage Homestay",
    location: "Pelling",
    rating: 4.6,
    price: "₹4,500",
    type: "Cultural",
    amenities: ["Local family", "Organic meals", "Cultural programs", "Garden"],
    proximity: "Walking distance to Pemayangtse",
  },
  {
    id: 3,
    name: "Mountain Lodge",
    location: "Yuksom",
    rating: 4.4,
    price: "₹6,800",
    type: "Adventure",
    amenities: ["Trekking base", "Campfire", "Guide services", "Equipment"],
    proximity: "Near Dubdi Monastery",
  },
];

const travelRoutes = [
  {
    id: 1,
    name: "Spiritual Circuit",
    duration: "5 days",
    monasteries: ["Rumtek", "Enchey", "Ganesh Tok"],
    difficulty: "Easy",
    highlights: ["Daily meditation", "Prayer participation", "Cultural immersion"],
  },
  {
    id: 2,
    name: "Heritage Trail",
    duration: "7 days",
    monasteries: ["Dubdi", "Pemayangtse", "Tashiding", "Sanga Choeling"],
    difficulty: "Moderate",
    highlights: ["Historical insights", "Architecture study", "Photography"],
  },
  {
    id: 3,
    name: "Complete Exploration",
    duration: "10 days",
    monasteries: ["All major monasteries", "Remote locations"],
    difficulty: "Challenging",
    highlights: ["Expert guidance", "Exclusive access", "Deep cultural study"],
  },
];

const TourismIntegration = () => {
  return (
    <section className="py-20 bg-gradient-prayer">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold sacred-text mb-4">
            Plan Your Sacred Journey
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Complete travel solutions for your monastery exploration. From transport to accommodation, 
            we help you experience Sikkim's spiritual heritage with comfort and authenticity.
          </p>
          <div className="w-24 h-1 bg-gradient-sunset mx-auto mt-6" />
        </div>

        <div className="max-w-6xl mx-auto space-y-16">
          {/* Travel Routes */}
          <div>
            <h3 className="text-2xl font-bold sacred-text mb-8 text-center">Recommended Routes</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {travelRoutes.map((route) => (
                <Card key={route.id} className="monastery-card">
                  <CardHeader>
                    <CardTitle className="text-lg sacred-text">{route.name}</CardTitle>
                    <div className="flex items-center justify-between">
                      <Badge className="bg-monastery-saffron/20 text-monastery-maroon">
                        {route.duration}
                      </Badge>
                      <Badge variant="outline" className="border-monastery-gold/30">
                        {route.difficulty}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold blessing-text mb-2">Monasteries</h4>
                      <div className="text-sm text-muted-foreground">
                        {route.monasteries.join(", ")}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold blessing-text mb-2">Highlights</h4>
                      <div className="space-y-1">
                        {route.highlights.map((highlight, index) => (
                          <div key={index} className="flex items-center text-sm">
                            <div className="w-1.5 h-1.5 bg-monastery-gold rounded-full mr-2" />
                            {highlight}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Button className="w-full btn-prayer">
                      Choose This Route
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Transportation */}
          <div>
            <h3 className="text-2xl font-bold sacred-text mb-8 text-center">Transportation Options</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {transportOptions.map((transport) => (
                <Card key={transport.id} className="monastery-card">
                  <CardHeader>
                    <CardTitle className="flex items-center text-lg sacred-text">
                      <Car className="mr-2 h-5 w-5 text-monastery-gold" />
                      {transport.type}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-monastery-gold" />
                        {transport.route}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2 text-monastery-gold" />
                        {transport.duration}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-2 text-monastery-gold" />
                        {transport.capacity}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold blessing-text mb-2">Features</h4>
                      <div className="space-y-1">
                        {transport.features.map((feature, index) => (
                          <div key={index} className="flex items-center text-sm">
                            <div className="w-1.5 h-1.5 bg-monastery-saffron rounded-full mr-2" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xl font-bold text-monastery-maroon">
                        {transport.price}
                      </span>
                      <Button size="sm" className="btn-monastery">
                        Book Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Accommodation */}
          <div>
            <h3 className="text-2xl font-bold sacred-text mb-8 text-center">Recommended Stays</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {accommodations.map((stay) => (
                <Card key={stay.id} className="monastery-card">
                  <CardHeader>
                    <CardTitle className="text-lg sacred-text">{stay.name}</CardTitle>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1 text-monastery-gold" />
                        <span className="text-sm text-muted-foreground">{stay.location}</span>
                      </div>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 mr-1 text-monastery-gold fill-current" />
                        <span className="text-sm font-medium">{stay.rating}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Badge className="bg-mandala-orange/20 text-monastery-maroon">
                      {stay.type} Stay
                    </Badge>

                    <div>
                      <h4 className="font-semibold blessing-text mb-2">Amenities</h4>
                      <div className="grid grid-cols-2 gap-1">
                        {stay.amenities.map((amenity, index) => (
                          <div key={index} className="flex items-center text-xs">
                            <Wifi className="h-3 w-3 mr-1 text-monastery-gold" />
                            {amenity}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="text-sm">
                      <span className="font-medium blessing-text">Location:</span>
                      <p className="text-muted-foreground">{stay.proximity}</p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-lg font-bold text-monastery-maroon">
                        {stay.price}/night
                      </span>
                      <Button size="sm" className="btn-prayer">
                        Reserve
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <Card className="monastery-card max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold sacred-text mb-4">
                  Ready for Your Spiritual Journey?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Let our travel experts create a personalized monastery tour that matches your 
                  interests, budget, and spiritual goals.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="btn-prayer">
                    Plan Custom Tour
                  </Button>
                  <Button variant="outline" size="lg">
                    Download Travel Guide
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TourismIntegration;