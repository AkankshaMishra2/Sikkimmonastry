import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Globe, Users, Mountain, Mail, Phone, MapPin } from "lucide-react";
import Footer from "@/components/Footer";

const About = () => {
  const impactStats = [
    { icon: Mountain, value: "15+", label: "Monasteries Preserved" },
    { icon: Users, value: "50K+", label: "Cultural Visitors" },
    { icon: Globe, value: "25+", label: "Countries Reached" },
    { icon: Heart, value: "100%", label: "Heritage Commitment" },
  ];

  const team = [
    {
      name: "Tenzin Norbu",
      role: "Cultural Heritage Director",
      description: "Preserving Sikkim's spiritual legacy through digital innovation.",
    },
    {
      name: "Dr. Maya Sherpa",
      role: "Archaeological Research Lead", 
      description: "Expert in Himalayan Buddhist art and monastery architecture.",
    },
    {
      name: "Karma Bhutia",
      role: "Technology & Innovation",
      description: "Building immersive experiences that honor our sacred traditions.",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-prayer relative overflow-hidden">
        <div className="absolute inset-0 mandala-border opacity-10" />
        <div className="container mx-auto px-6 text-center relative">
          <h1 className="text-5xl md:text-6xl font-bold sacred-text mb-6">
            Preserving Sacred Heritage
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
            Monastery360 bridges ancient wisdom with modern technology, creating immersive 
            experiences that preserve Sikkim's spiritual heritage for future generations.
          </p>
          <div className="w-32 h-1 bg-gradient-sunset mx-auto" />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="monastery-card">
              <CardHeader>
                <CardTitle className="text-3xl sacred-text text-center">
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To digitally preserve and share the sacred heritage of Sikkim's monasteries, 
                  making ancient wisdom accessible to global audiences while maintaining 
                  cultural authenticity and spiritual reverence.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-monastery-gold rounded-full flex items-center justify-center">
                      <span className="text-monastery-maroon text-sm">✓</span>
                    </div>
                    <span>Cultural Heritage Preservation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-monastery-gold rounded-full flex items-center justify-center">
                      <span className="text-monastery-maroon text-sm">✓</span>
                    </div>
                    <span>Immersive Virtual Experiences</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-monastery-gold rounded-full flex items-center justify-center">
                      <span className="text-monastery-maroon text-sm">✓</span>
                    </div>
                    <span>Global Cultural Education</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="monastery-card">
              <CardHeader>
                <CardTitle className="text-3xl sacred-text text-center">
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To become the world's premier digital gateway to Himalayan Buddhist 
                  culture, fostering understanding, respect, and appreciation for 
                  Sikkim's monastic traditions across all communities.
                </p>
                <div className="bg-gradient-monastery/10 p-6 rounded-lg border border-monastery-gold/20">
                  <blockquote className="text-center italic blessing-text text-lg">
                    "Preserving the past, inspiring the future - 
                    where ancient wisdom meets modern technology."
                  </blockquote>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-20 bg-gradient-prayer">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold sacred-text mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Measuring our commitment to preserving heritage and boosting cultural tourism
            </p>
            <div className="w-24 h-1 bg-gradient-sunset mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <Card key={index} className="monastery-card text-center group hover:scale-105 transition-transform">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-monastery rounded-full flex items-center justify-center mx-auto mb-4 mandala-glow">
                    <stat.icon className="h-8 w-8 text-prayer-cream" />
                  </div>
                  <h3 className="text-3xl font-bold sacred-text mb-2 text-monastery-maroon">
                    {stat.value}
                  </h3>
                  <p className="text-muted-foreground font-medium">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold sacred-text mb-4">
              Our Cultural Guardians
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Dedicated professionals committed to preserving Sikkim's sacred heritage
            </p>
            <div className="w-24 h-1 bg-gradient-sunset mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="monastery-card text-center group">
                <CardContent className="p-8">
                  <div className="w-24 h-24 bg-gradient-monastery rounded-full mx-auto mb-6 mandala-glow flex items-center justify-center">
                    <span className="text-prayer-cream text-2xl font-bold">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold sacred-text mb-2">
                    {member.name}
                  </h3>
                  <p className="text-monastery-gold font-semibold mb-4">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-gradient-prayer">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold sacred-text mb-4">
                Connect With Us
              </h2>
              <p className="text-xl text-muted-foreground">
                Join our mission to preserve and share Sikkim's sacred heritage
              </p>
              <div className="w-24 h-1 bg-gradient-sunset mx-auto mt-6" />
            </div>

            <Card className="monastery-card">
              <CardContent className="p-12">
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-monastery-gold rounded-full flex items-center justify-center">
                        <Mail className="h-6 w-6 text-monastery-maroon" />
                      </div>
                      <div>
                        <h3 className="font-bold blessing-text">Email</h3>
                        <p className="text-muted-foreground">heritage@monastery360.org</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-monastery-gold rounded-full flex items-center justify-center">
                        <Phone className="h-6 w-6 text-monastery-maroon" />
                      </div>
                      <div>
                        <h3 className="font-bold blessing-text">Phone</h3>
                        <p className="text-muted-foreground">+91 3592 123456</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-monastery-gold rounded-full flex items-center justify-center">
                        <MapPin className="h-6 w-6 text-monastery-maroon" />
                      </div>
                      <div>
                        <h3 className="font-bold blessing-text">Address</h3>
                        <p className="text-muted-foreground">
                          Cultural Heritage Center<br />
                          Gangtok, Sikkim 737101
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-xl font-bold sacred-text">Get Involved</h3>
                    <p className="text-muted-foreground">
                      Whether you're a cultural enthusiast, researcher, or digital heritage advocate, 
                      we welcome collaboration in preserving Sikkim's sacred traditions.
                    </p>
                    <div className="space-y-4">
                      <Button className="btn-monastery w-full">
                        Join Our Heritage Mission
                      </Button>
                      <Button variant="outline" className="w-full hover:bg-monastery-saffron/10">
                        Volunteer Opportunities
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;