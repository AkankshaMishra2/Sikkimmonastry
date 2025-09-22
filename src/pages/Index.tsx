import Hero from "@/components/Hero";
import AIAssistant from "@/components/AIAssistant";
import VirtualTour from "@/components/VirtualTour";
import MonasteryProfiles from "@/components/MonasteryProfiles";
import InteractiveMap from "@/components/InteractiveMap";
import CulturalCalendar from "@/components/CulturalCalendar";
import DigitalArchives from "@/components/DigitalArchives";
import TourismIntegration from "@/components/TourismIntegration";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <MonasteryProfiles />
      <VirtualTour />
      <InteractiveMap />
      <AIAssistant />
      <CulturalCalendar />
      <DigitalArchives />
      <TourismIntegration />
      <Footer />
    </div>
  );
};

export default Index;
