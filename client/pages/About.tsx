import React from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AboutHero from "@/components/AboutHero";
import AboutServices from "@/components/AboutServices";
import AboutVision from "@/components/AboutVision";
import AboutMission from "@/components/AboutMission";
import AboutContact from "@/components/AboutContact";
import AboutNewsletter from "@/components/AboutNewsletter";

export default function About() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <AboutHero />
      <AboutServices />
      <AboutVision />
      <AboutMission />
      <AboutContact />
      <AboutNewsletter />
      <Footer />
    </div>
  );
}
