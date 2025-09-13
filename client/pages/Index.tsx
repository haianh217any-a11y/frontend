import React from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import Services from "@/components/Services";
import WorkflowSection from "@/components/WorkflowSection";
import CustomerFeedback from "@/components/CustomerFeedback";
import CallToAction from "@/components/CallToAction";
import Partners from "@/components/Partners";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <AboutUs />
      <Services />
      <WorkflowSection className="mb-16" /> {/* Added margin-bottom for spacing on mobile */}
      <CustomerFeedback />
      <CallToAction />
      <Partners />
      <Contact />
      <Footer />
    </div>
  );
}
