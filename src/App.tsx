import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Monasteries from "./pages/Monasteries";
import VirtualTourPage from "./pages/VirtualTourPage";
import Archives from "./pages/Archives";
import CulturalCalendarPage from "./pages/CulturalCalendarPage";
import AIAssistantPage from "./pages/AIAssistantPage";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/monasteries" element={<Monasteries />} />
          <Route path="/virtual-tour" element={<VirtualTourPage />} />
          <Route path="/archives" element={<Archives />} />
          <Route path="/cultural-calendar" element={<CulturalCalendarPage />} />
          <Route path="/ai-assistant" element={<AIAssistantPage />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
