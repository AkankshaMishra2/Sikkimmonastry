import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Eye, Search, Archive, BookOpen, Palette, Scroll } from "lucide-react";
import { Input } from "@/components/ui/input";

const archives = [
  {
    id: 1,
    title: "Ancient Tibetan Manuscript",
    type: "Manuscript",
    period: "15th Century",
    monastery: "Pemayangtse",
    description: "Handwritten Buddhist texts in classical Tibetan script",
    format: "Digital Scan - 300 DPI",
    pages: 156,
    language: "Classical Tibetan",
    significance: "High",
  },
  {
    id: 2,
    title: "Prayer Wheel Inscriptions",
    type: "Epigraphy",
    period: "18th Century",
    monastery: "Rumtek",
    description: "Sacred mantras carved on traditional prayer wheels",
    format: "High-res Photography",
    pages: 24,
    language: "Sanskrit/Tibetan",
    significance: "Medium",
  },
  {
    id: 3,
    title: "Monastery Wall Murals",
    type: "Art",
    period: "17th Century",
    monastery: "Dubdi",
    description: "Traditional Buddhist iconography and spiritual narratives",
    format: "360° Digital Imaging",
    pages: 45,
    language: "Visual Art",
    significance: "High",
  },
  {
    id: 4,
    title: "Ritual Dance Documentation",
    type: "Cultural",
    period: "19th Century",
    monastery: "Tashiding",
    description: "Traditional Cham dance movements and ceremonial protocols",
    format: "Illustrated Codex",
    pages: 78,
    language: "Tibetan/English",
    significance: "Medium",
  },
  {
    id: 5,
    title: "Architectural Blueprints",
    type: "Architecture",
    period: "20th Century",
    monastery: "Enchey",
    description: "Traditional monastery construction techniques and designs",
    format: "Technical Drawings",
    pages: 32,
    language: "Annotated Plans",
    significance: "High",
  },
  {
    id: 6,
    title: "Sacred Geometry Studies",
    type: "Manuscript",
    period: "16th Century",
    monastery: "Pemayangtse",
    description: "Mandala construction and spiritual symbolism texts",
    format: "Illuminated Manuscript",
    pages: 89,
    language: "Sanskrit",
    significance: "High",
  },
];

const DigitalArchives = () => {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Manuscript": return <BookOpen className="h-4 w-4" />;
      case "Art": return <Palette className="h-4 w-4" />;
      case "Epigraphy": return <Scroll className="h-4 w-4" />;
      case "Cultural": return <Archive className="h-4 w-4" />;
      case "Architecture": return <Archive className="h-4 w-4" />;
      default: return <BookOpen className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Manuscript": return "bg-monastery-saffron/20 text-monastery-maroon";
      case "Art": return "bg-mandala-orange/20 text-monastery-maroon";
      case "Epigraphy": return "bg-monastery-gold/20 text-monastery-maroon";
      case "Cultural": return "bg-himalayan-blue/20 text-monastery-maroon";
      case "Architecture": return "bg-prayer-cream text-monastery-maroon";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getSignificanceBadge = (significance: string) => {
    return significance === "High" ? (
      <Badge className="bg-monastery-gold/30 text-monastery-maroon text-xs">
        High Value
      </Badge>
    ) : (
      <Badge variant="secondary" className="text-xs">
        Research Material
      </Badge>
    );
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-monastery rounded-full mb-6 mandala-glow">
            <Archive className="h-8 w-8 text-prayer-cream" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold sacred-text mb-4">
            Digital Archives
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Preserve and explore centuries of Buddhist heritage through our comprehensive digital collection. 
            Access ancient manuscripts, sacred art, and historical documents.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Search and Filter */}
          <Card className="monastery-card mb-8">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search archives by title, monastery, or period..."
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="hover:bg-monastery-saffron/10">
                    All Types
                  </Button>
                  <Button variant="outline" className="hover:bg-monastery-saffron/10">
                    High Value
                  </Button>
                  <Button variant="outline" className="hover:bg-monastery-saffron/10">
                    Recent
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Archives Grid */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            {archives.map((archive) => (
              <Card key={archive.id} className="monastery-card">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg sacred-text mb-2">
                        {archive.title}
                      </CardTitle>
                      <div className="flex items-center gap-2 mb-3">
                        <Badge className={getTypeColor(archive.type)}>
                          <span className="mr-1">{getTypeIcon(archive.type)}</span>
                          {archive.type}
                        </Badge>
                        {getSignificanceBadge(archive.significance)}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {archive.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Period:</span>
                      <p className="font-medium text-monastery-maroon">{archive.period}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Monastery:</span>
                      <p className="font-medium text-monastery-maroon">{archive.monastery}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Pages:</span>
                      <p className="font-medium text-monastery-maroon">{archive.pages}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Language:</span>
                      <p className="font-medium text-monastery-maroon">{archive.language}</p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <p className="text-xs text-muted-foreground mb-3">
                      Format: {archive.format}
                    </p>
                    <div className="flex gap-2">
                      <Button size="sm" className="btn-prayer flex-1">
                        <Eye className="mr-2 h-4 w-4" />
                        View Archive
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Archive Statistics */}
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { label: "Total Documents", value: "1,247", icon: BookOpen },
              { label: "Manuscripts", value: "456", icon: Scroll },
              { label: "Art Pieces", value: "289", icon: Palette },
              { label: "Digital Scans", value: "3.2TB", icon: Archive },
            ].map((stat, index) => (
              <Card key={index} className="monastery-card">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-gradient-monastery rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="h-6 w-6 text-prayer-cream" />
                  </div>
                  <div className="text-2xl font-bold sacred-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="btn-saffron">
              Browse Complete Archive
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DigitalArchives;