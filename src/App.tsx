import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import EventsAndInsights from "./pages/EventsAndInsights";
import Expertise from "./pages/Expertise";
import Consultants from "./pages/Consultants";
import VisionAndMission from "./pages/VisionAndMission";
import FMCG from "./pages/FMCG";
import Pharma from "./pages/Pharma";
import Education from "./pages/Education";
import Consumer from "./pages/Consumer";
import Retail from "./pages/Retail";
import Automobile from "./pages/Automobile";
import Construction from "./pages/Construction";
import Finance from "./pages/Finance";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/events-insights" element={<EventsAndInsights />} />
          <Route path="/expertise" element={<Expertise />} />
          <Route path="/consultants" element={<Consultants />} />
          <Route path="/vision-mission" element={<VisionAndMission />} />
          <Route path="/industries/fmcg" element={<FMCG />} />
          <Route path="/industries/pharma" element={<Pharma />} />
          <Route path="/industries/education" element={<Education />} />
          <Route path="/industries/consumer" element={<Consumer />} />
          <Route path="/industries/retail" element={<Retail />} />
          <Route path="/industries/automobile" element={<Automobile />} />
          <Route path="/industries/construction" element={<Construction />} />
          <Route path="/industries/finance" element={<Finance />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
