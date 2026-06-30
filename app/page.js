"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import CurtainHero from "@/components/CurtainHero";
import AboutStats from "@/components/AboutStats";
import WhyChooseUs from "@/components/WhyChooseUs";
import ServicesGrid from "@/components/ServicesGrid";
import RealMomentsGallery from "@/components/RealMomentsGallery";
import PricingTiers from "@/components/PricingTiers";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import FaqAccordion from "@/components/FaqAccordion";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function Home() {
  const marqueeItems = [
    "Private Theatre Screening",
    "Birthday Backdrops",
    "Fairy-Lit Proposals",
    "Pastel Baby Showers",
    "Candlelight Dinners",
    "Surprise Gift Hampers",
    "Kids Theme Parties",
    "Outdoor Lawn Styling",
  ];

  // Duplicate items for seamless infinite scroll
  const fullMarquee = [...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <>
      {/* Demo Banner */}
      <div className="demo-banner">
        ✦ Special Offer: Intimate styling packages start from just ₹199! Book your slots for July &amp; August now.
      </div>

      <Navbar />

      <main>
        {/* Theatrical Curtain Hero Section */}
        <CurtainHero />

        {/* Text Marquee Scrolling Strip */}
        <div className="marquee-strip">
          <div className="marquee-track">
            {fullMarquee.map((item, idx) => (
              <span key={idx} className="marquee-item">
                <span className="marquee-star">✦</span> {item}
              </span>
            ))}
          </div>
        </div>

        {/* About Story & Stats Row */}
        <AboutStats />

        {/* Why Choose Us Icons Grid */}
        <WhyChooseUs />

        {/* Service Package Selection Grid */}
        <ServicesGrid />

        {/* Real Moments Visual Proof */}
        <RealMomentsGallery />

        {/* 3-Tier Pricing Packages */}
        <PricingTiers />

        {/* Process Roadmap */}
        <HowItWorks />

        {/* Reviews and Instagram Grid Mockup */}
        <Testimonials />

        {/* Direct Accordion Q&A */}
        <FaqAccordion />

        {/* Booking Form and Map Coordinates */}
        <BookingForm />
      </main>

      <Footer />

      {/* Floating Action Button */}
      <WhatsAppFab />

      <style jsx global>{`
        /* Demo Banner */
        .demo-banner {
          background: var(--rose);
          color: var(--white);
          text-align: center;
          font-family: 'Space Mono', monospace;
          font-size: 0.78rem;
          font-weight: 700;
          padding: 10px 14px;
          position: relative;
          z-index: 101;
          letter-spacing: 0.02em;
          box-shadow: 0 2px 10px rgba(199, 93, 77, 0.2);
        }

        /* Marquee Strip */
        .marquee-strip {
          background: var(--wine);
          color: var(--white);
          padding: 18px 0;
          overflow: hidden;
          white-space: nowrap;
          border-top: 1px solid rgba(242, 200, 121, 0.15);
          border-bottom: 1px solid rgba(242, 200, 121, 0.15);
          position: relative;
          z-index: 15;
          display: flex;
          align-items: center;
        }

        .marquee-track {
          display: inline-flex;
          gap: 60px;
          animation: marquee 35s linear infinite;
        }

        .marquee-item {
          font-family: 'Fraunces', serif;
          font-style: italic;
          font-size: 1.15rem;
          color: var(--gold);
          display: inline-flex;
          align-items: center;
          gap: 60px;
          font-weight: 500;
        }

        .marquee-star {
          color: var(--rose);
          font-style: normal;
          font-size: 0.9rem;
        }

        /* Layout & Typography Overrides for React */
        section {
          padding: 100px 0;
        }
      `}</style>
    </>
  );
}
