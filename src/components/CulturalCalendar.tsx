import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Users, Star } from "lucide-react";
import { useState } from "react";

const events = [
  {
    id: 1,
    name: "Losar Festival",
    date: "February 12-14, 2024",
    time: "6:00 AM - 8:00 PM",
    location: "Rumtek Monastery",
    description: "Tibetan New Year celebration with traditional dances, prayers, and offerings",
    type: "Festival",
    participants: "Open to all",
    significance: "Major",
    activities: ["Cham Dance", "Butter Sculptures", "Prayer Ceremonies", "Traditional Music"],
  },
  {
    id: 2,
    name: "Buddha Purnima",
    date: "May 23, 2024",
    time: "5:30 AM - 9:00 PM",
    location: "All Monasteries",
    description: "Celebration of Buddha's birth, enlightenment, and death",
    type: "Religious",
    participants: "Public welcome",
    significance: "Major",
    activities: ["Meditation Sessions", "Dharma Teachings", "Candlelight Procession", "Community Feast"],
  },
  {
    id: 3,
    name: "Hemis Festival",
    date: "July 15-16, 2024",
    time: "9:00 AM - 6:00 PM",
    location: "Pemayangtse Monastery",
    description: "Annual masked dance festival honoring Guru Padmasambhava",
    type: "Festival",
    participants: "All visitors",
    significance: "Major",
    activities: ["Masked Dances", "Traditional Costumes", "Sacred Music", "Blessed Offerings"],
  },
  {
    id: 4,
    name: "Drupka Teshi",
    date: "August 8, 2024",
    time: "7:00 AM - 5:00 PM",
    location: "Dubdi Monastery",
    description: "First teaching of Buddha at Sarnath commemoration",
    type: "Religious",
    participants: "Devotees only",
    significance: "Medium",
    activities: ["Scripture Reading", "Group Meditation", "Offering Rituals", "Community Discussion"],
  },
  {
    id: 5,
    name: "Dashain Festival",
    date: "October 10-17, 2024",
    time: "6:00 AM - 7:00 PM",
    location: "Multiple Monasteries",
    description: "Hindu-Buddhist cultural celebration with prayers and festivities",
    type: "Cultural",
    participants: "Community event",
    significance: "Major",
    activities: ["Cultural Performances", "Food Festivals", "Art Exhibitions", "Blessing Ceremonies"],
  },
];

const CulturalCalendar = () => {
  const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(events[0]);

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Festival": return "bg-monastery-saffron/20 text-monastery-maroon";
      case "Religious": return "bg-monastery-gold/20 text-monastery-maroon";
      case "Cultural": return "bg-mandala-orange/20 text-monastery-maroon";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getSignificanceIcon = (significance: string) => {
    return significance === "Major" ? (
      <Star className="h-4 w-4 text-monastery-gold fill-current" />
    ) : (
      <Star className="h-4 w-4 text-muted-foreground" />
    );
  };

  return (
    <section className="py-20 bg-gradient-prayer">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-monastery rounded-full mb-6 mandala-glow">
            <Calendar className="h-8 w-8 text-prayer-cream" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold sacred-text mb-4">
            Cultural Calendar
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join sacred festivals and spiritual celebrations throughout the year. 
            Experience authentic Buddhist traditions and cultural heritage events.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Events List */}
            <div className="lg:col-span-2 space-y-4">
              {events.map((event) => (
                <Card 
                  key={event.id} 
                  className={`monastery-card cursor-pointer transition-all ${
                    selectedEvent?.id === event.id ? "ring-2 ring-monastery-gold shadow-mandala" : ""
                  }`}
                  onClick={() => setSelectedEvent(event)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold sacred-text">{event.name}</h3>
                          {getSignificanceIcon(event.significance)}
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {event.description}
                        </p>
                      </div>
                      <Badge className={getTypeColor(event.type)}>
                        {event.type}
                      </Badge>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-monastery-gold" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2 text-monastery-gold" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-monastery-gold" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Event Details */}
            <div className="space-y-6">
              {selectedEvent && (
                <Card className="monastery-card">
                  <CardHeader>
                    <CardTitle className="text-xl sacred-text">
                      {selectedEvent.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center text-sm">
                        <Users className="h-4 w-4 mr-2 text-monastery-gold" />
                        <span>{selectedEvent.participants}</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <MapPin className="h-4 w-4 mr-2 text-monastery-gold" />
                        <span>{selectedEvent.location}</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Clock className="h-4 w-4 mr-2 text-monastery-gold" />
                        <span>{selectedEvent.time}</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold blessing-text mb-3">Activities</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {selectedEvent.activities.map((activity, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="justify-center text-xs border-monastery-saffron/30"
                          >
                            {activity}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Button className="w-full btn-prayer">
                        Book Participation
                      </Button>
                      <Button variant="outline" className="w-full">
                        Add to Calendar
                      </Button>
                    </div>

                    <div className="text-xs text-muted-foreground">
                      <p>
                        * Booking ensures reserved seating and participation in ceremonial activities. 
                        Please dress modestly and arrive 30 minutes early.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Upcoming Events Summary */}
              <Card className="monastery-card">
                <CardHeader>
                  <CardTitle className="text-lg sacred-text">This Month</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total Events</span>
                      <span className="font-semibold text-monastery-maroon">5</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Major Festivals</span>
                      <span className="font-semibold text-monastery-maroon">3</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Open to Public</span>
                      <span className="font-semibold text-monastery-maroon">4</span>
                    </div>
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

export default CulturalCalendar;