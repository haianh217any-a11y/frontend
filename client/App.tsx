import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import GoogleAds from "./pages/GoogleAds";
import FacebookAds from "./pages/FacebookAds";
import TikTokAds from "./pages/TikTokAds";
import ZaloAds from "./pages/ZaloAds";
import BookingBao from "./pages/BookingBao";
import News from "./pages/News";
import Careers from "./pages/Careers";
import Projects from "./pages/Projects";
import ContactPage from "./pages/ContactPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/google-ads" element={<GoogleAds />} />
          <Route path="/services/facebook-ads" element={<FacebookAds />} />
          <Route path="/services/tiktok-ads" element={<TikTokAds />} />
          <Route path="/services/zalo-ads" element={<ZaloAds />} />
          <Route path="/services/booking-bao" element={<BookingBao />} />
          <Route path="/news" element={<News />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <ScrollToTopButton />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
