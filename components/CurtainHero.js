"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Calendar } from "lucide-react";

export default function CurtainHero() {
  const lightsArray = Array.from({ length: 24 });

  return (
    <header
      style={{
        position: "relative",
        minHeight: "100vh",
        background: `radial-gradient(120% 100% at 50% -10%, rgba(74, 37, 64, 0.45) 0%, var(--curtain-dark) 65%), url('/images/hero_backdrop.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Drifting Background Light Orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>

      {/* Fairy Lights Ceiling */}
      <div className="lights">
        {lightsArray.map((_, i) => (
          <span
            key={i}
            className={`light delay-${(i % 6) + 1}`}
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "var(--gold)",
              marginTop: "24px",
              animation: "twinkle 2.5s ease-in-out infinite",
            }}
          />
        ))}
      </div>

      {/* Curtain Panels */}
      {/* Left Curtain */}
      <div className="curtain curtain-left" />
      {/* Right Curtain */}
      <div className="curtain curtain-right" />

      {/* Hero Content Grid */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          maxWidth: "850px",
          padding: "0 24px",
          marginTop: "60px",
        }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.3 }}
          className="eyebrow"
          style={{ color: "var(--gold)" }}
        >
          Hesaraghatta, Bengaluru · Private Theatre &amp; Outdoor Celebrations
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.6 }}
          style={{
            color: "var(--ivory)",
            fontSize: "clamp(2.3rem, 5.5vw, 4.2rem)",
            lineHeight: "1.1",
            margin: "18px 0 24px",
            fontFamily: "Fraunces, serif",
          }}
        >
          Every moment <span className="highlight">cherished</span>,
          <br />
          every celebration a <span className="highlight">bang</span>.
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.9 }}
          style={{
            color: "var(--ivory-dim)",
            fontSize: "clamp(0.95rem, 2vw, 1.15rem)",
            maxWidth: "680px",
            margin: "0 auto 36px",
            lineHeight: "1.65",
          }}
        >
          Private theatre screenings, candlelight dinners, birthday and baby shower decor, and proposal setups — fully styled, fully managed, just for your people.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.2 }}
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "44px",
          }}
        >
          <a href="#book" className="btn-primary">
            <Calendar size={18} />
            Check dates &amp; book
          </a>
          <a
            href="https://wa.me/919901708569?text=Hi!%20I'm%2520interested%2520in%2520booking%2520a%2520celebration%2520with%2520Cherish%2520Bang%2520Celebrations%2520✨"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <MessageSquare size={18} />
            Chat on WhatsApp
          </a>
        </motion.div>

        {/* Trust Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 3.5 }}
          className="trust-strip"
        >
          <div className="trust-item">
            <span className="trust-num">297+</span> Happy Clients
          </div>
          <div className="divider">✦</div>
          <div className="trust-item">
            <span className="trust-num">78+</span> Events Styled
          </div>
          <div className="divider">✦</div>
          <div className="trust-item">
            <span className="trust-num">5.0 ★</span> Rating
          </div>
        </motion.div>
      </div>

      {/* Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ duration: 0.8, delay: 3.8 }}
        className="scroll-cue"
      >
        <span>Scroll</span>
        <div className="scroll-line" />
      </motion.div>

      {/* Styled JSX Scoped Styles */}
      <style jsx>{`
        /* Curtain Styles */
        .curtain {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 53%;
          z-index: 20;
          background: 
            repeating-linear-gradient(90deg, #2b1624 0px, #3d1f33 14px, #4a2540 28px, #3d1f33 42px, #2b1624 56px),
            linear-gradient(180deg, #4a2540 0%, #1f0f1a 100%);
          box-shadow: inset -25px 0 50px rgba(0, 0, 0, 0.6), 
                      inset 25px 0 50px rgba(0, 0, 0, 0.6);
        }

        .curtain-left {
          left: 0;
          border-radius: 0 0 40px 0;
          transform-origin: left center;
          animation: openCurtainLeft 3.5s 0.3s cubic-bezier(0.25, 1, 0.5, 1) forwards;
          border-right: 2px solid var(--gold);
        }

        .curtain-right {
          right: 0;
          border-radius: 0 0 0 40px;
          transform-origin: right center;
          animation: openCurtainRight 3.5s 0.3s cubic-bezier(0.25, 1, 0.5, 1) forwards;
          border-left: 2px solid var(--gold);
        }

        @keyframes openCurtainLeft {
          to {
            transform: translateX(-102%) scaleX(0.5);
            opacity: 0.25;
            pointer-events: none;
          }
        }

        @keyframes openCurtainRight {
          to {
            transform: translateX(102%) scaleX(0.5);
            opacity: 0.25;
            pointer-events: none;
          }
        }

        /* Fairy Lights Ceiling */
        .lights {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 80px;
          display: flex;
          justify-content: space-evenly;
          z-index: 25;
          pointer-events: none;
        }

        /* Drifting Background Light Orbs */
        .orb {
          position: absolute;
          border-radius: 50%;
          mix-blend-mode: screen;
          filter: blur(100px);
          opacity: 0.15;
          z-index: 5;
          animation: drift 25s infinite alternate ease-in-out;
        }

        .orb-1 {
          width: 300px;
          height: 300px;
          background: var(--gold);
          top: 10%;
          left: 15%;
        }

        .orb-2 {
          width: 400px;
          height: 400px;
          background: var(--rose);
          bottom: 15%;
          right: 10%;
          animation-delay: -5s;
          animation-duration: 30s;
        }

        .orb-3 {
          width: 250px;
          height: 250px;
          background: #9c4d6c;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation-delay: -10s;
          animation-duration: 20s;
        }

        /* Highlights */
        .highlight {
          font-style: italic;
          color: var(--gold);
          font-weight: 600;
          text-shadow: 0 0 15px rgba(242, 200, 121, 0.2);
        }

        /* Buttons */
        .btn-primary {
          display:inline-flex;
          align-items:center;
          gap: 10px;
          padding: 15px 32px;
          border-radius: 4px;
          font-size: 0.95rem;
          font-weight: 700;
          background: var(--gold);
          color: var(--curtain-dark);
          box-shadow: 0 4px 20px rgba(242, 200, 121, 0.3);
          border: 1px solid var(--gold);
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          background: #f7d894;
          box-shadow: 0 6px 24px rgba(242, 200, 121, 0.4);
        }

        .btn-ghost {
          display:inline-flex;
          align-items:center;
          gap: 10px;
          padding: 15px 32px;
          border-radius: 4px;
          font-size: 0.95rem;
          font-weight: 600;
          background: transparent;
          color: var(--ivory);
          border: 1px solid rgba(247, 237, 228, 0.3);
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .btn-ghost:hover {
          transform: translateY(-2px);
          border-color: var(--gold);
          color: var(--gold);
          box-shadow: 0 6px 20px rgba(242, 200, 121, 0.1);
        }

        /* Trust Strip */
        .trust-strip {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          color: var(--ivory-dim);
          font-size: 0.85rem;
          font-family: 'Space Mono', monospace;
          background: rgba(31, 15, 26, 0.6);
          padding: 12px 28px;
          border-radius: 30px;
          border: 1px solid rgba(247, 237, 228, 0.08);
          backdrop-filter: blur(4px);
          max-width: fit-content;
          margin: 0 auto;
        }

        .trust-item {
          color: rgba(247, 237, 228, 0.85) !important;
        }

        .trust-num {
          color: var(--gold);
          font-weight: 700;
        }

        .divider {
          color: var(--rose);
          font-size: 0.6rem;
        }

        /* Scroll Cue */
        .scroll-cue {
          position: absolute;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%);
          color: var(--ivory-dim);
          font-size: 0.72rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          pointer-events: none;
        }

        .scroll-line {
          width: 1px;
          height: 32px;
          background: var(--gold);
          animation: pulseLine 1.8s ease-in-out infinite;
        }

        @keyframes pulseLine {
          0%, 100% {
            opacity: 0.2;
            transform: scaleY(0.8);
          }
          50% {
            opacity: 1;
            transform: scaleY(1.2);
          }
        }

        @media (max-width: 768px) {
          .curtain {
            width: 58%;
          }
          .trust-strip {
            flex-direction: column;
            gap: 8px;
            border-radius: 12px;
            padding: 16px 20px;
          }
          .divider {
            display: none;
          }
          .btn-primary, .btn-ghost {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </header>
  );
}
