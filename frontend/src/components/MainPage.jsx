import React, { useState } from "react";
import Navbar from "./landing/Navbar.jsx";
import HeroSection from "./landing/HeroSection.jsx";
import Ecosystem from "./landing/Ecosystem.jsx";
import CopilotWorkspace from "./landing/CopilotWorkspace.jsx";
import FieldRadar from "./landing/FieldRadar.jsx";
import Testimonials from "./landing/Testimonials.jsx";
import YieldCalculator from "./landing/YieldCalculator.jsx";
import Footer from "./landing/Footer.jsx";
import DemoModal from "./landing/DemoModal.jsx";

export default function MainPage() {
  const [showDemoModal, setShowDemoModal] = useState(false);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full bg-surface text-on-surface antialiased font-body-md overflow-x-hidden">
      {/* 1. Header & Navigation */}
      <Navbar onScrollTo={scrollTo} />

      {/* 2. Main Page Sections */}
      <main className="w-full pt-20 bg-surface">
        <HeroSection
          onScrollTo={scrollTo}
          onShowDemo={() => setShowDemoModal(true)}
        />
        <Ecosystem />
        <CopilotWorkspace />
        <FieldRadar onScrollTo={scrollTo} />
        <Testimonials />
        <YieldCalculator />
      </main>

      {/* 3. Footer */}
      <Footer />

      {/* 4. Interactive Video Demo Modal */}
      <DemoModal
        isOpen={showDemoModal}
        onClose={() => setShowDemoModal(false)}
      />
    </div>
  );
}
