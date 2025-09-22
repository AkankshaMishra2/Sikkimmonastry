import { Button } from "@/components/ui/button";
import { ArrowRight, Play, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import monasteryHero from "@/assets/monastery-hero.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${monasteryHero})` }}
      >
        <div className="absolute inset-0 bg-monastery-maroon/30 backdrop-blur-[0.5px]" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 border-2 border-monastery-gold/20 rounded-full prayer-pattern" />
      <div className="absolute bottom-20 right-20 w-24 h-24 border border-monastery-saffron/30 rotate-45" />

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
        {/* Logo/Brand */}
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-bold mb-4">
            <span className="text-monastery-gold">Monastery</span>
            <span className="text-prayer-cream">360</span>
          </h1>
          <div className="w-32 h-1 bg-gradient-sunset mx-auto mb-6" />
          <p className="text-xl md:text-2xl text-prayer-cream/90 font-medium">
            Step inside the sacred monasteries of Sikkim
          </p>
        </div>

        {/* Description */}
        <p className="text-lg md:text-xl text-prayer-cream/80 mb-12 max-w-3xl mx-auto leading-relaxed">
          Discover the spiritual heritage of the Himalayas through immersive 3D tours, 
          AI-guided exploration, and rich cultural narratives of Sikkim's ancient monasteries.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link to="/virtual-tour">
            <Button 
              size="lg" 
              className="btn-prayer text-lg px-8 py-6 rounded-xl group"
            >
              <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              Explore 3D Tour
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          
          <Link to="/monasteries">
            <Button 
              variant="outline" 
              size="lg"
              className="bg-prayer-cream/10 border-monastery-gold/30 text-prayer-cream hover:bg-prayer-cream/20 text-lg px-8 py-6 rounded-xl backdrop-blur-sm"
            >
              Browse Monasteries
            </Button>
          </Link>
          
          <Link to="/ai-assistant">
            <Button 
              variant="outline" 
              size="lg"
              className="bg-himalayan-blue/20 border-monastery-saffron/30 text-prayer-cream hover:bg-himalayan-blue/30 text-lg px-8 py-6 rounded-xl backdrop-blur-sm"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              AI Assistant
            </Button>
          </Link>
        </div>

        {/* Cultural Accent */}
        <div className="mt-16 flex justify-center">
          <div className="flex items-center space-x-4 text-monastery-gold/60">
            <div className="w-12 h-0.5 bg-gradient-sunset" />
            <span className="text-sm tracking-widest font-medium">༄༅། །རིག་གནས་རྗེས་དྲན། །</span>
            <div className="w-12 h-0.5 bg-gradient-sunset" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-monastery-gold/40 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-monastery-gold/60 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;