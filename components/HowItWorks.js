"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageSquare, Paintbrush, Award, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const steps = [
    {
      num: "01",
      microTag: "Takes 2 minutes",
      title: "Choose & Message",
      desc: "Pick a package or just tell us what you're celebrating — over WhatsApp, call, or the form below.",
      support: "Avg. response time: under 15 minutes",
      icon: <MessageSquare size={20} style={{ color: "var(--white)" }} />,
    },
    {
      num: "02",
      microTag: "We handle everything",
      title: "We Style It",
      desc: "We confirm your date, design your theme, and arrive early to set everything up — start to finish.",
      support: "Setup completed before you arrive — always",
      icon: <Paintbrush size={20} style={{ color: "var(--white)" }} />,
    },
    {
      num: "03",
      microTag: "All you have to do",
      title: "You Just Show Up",
      desc: "Walk into a fully decorated, ready-to-celebrate space. We handle breakdown after — you just enjoy it.",
      support: "Zero cleanup, zero stress",
      icon: <Award size={20} style={{ color: "var(--white)" }} />,
    },
  ];

  return (
    <section
      id="process"
      style={{
        padding: "120px 0",
        background: "var(--curtain-dark)",
        color: "var(--ivory)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="wrap" ref={containerRef}>
        {/* Section Header */}
        <div className="section-head text-center" style={{ maxWidth: "600px", margin: "0 auto 60px", textAlign: "center" }}>
          <span className="eyebrow" style={{ color: "var(--gold)" }}>Booking, Simplified</span>
          <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: "var(--ivory)", marginTop: "10px" }}>
            From "I want this" to celebrating — in 3 steps
          </h2>
          <p style={{ color: "var(--ivory-dim)", marginTop: "14px", fontSize: "1.05rem" }}>
            No back-and-forth, no confusing forms. Just message us and we take it from there.
          </p>
        </div>

        {/* Desktop Process Container */}
        <div className="process-desktop-container">
          {/* SVG Connecting Line (animates drawing itself left-to-right) */}
          <svg className="connecting-line-svg" viewBox="0 0 1000 10" fill="none" xmlns="http://www.w3.org/2000/svg">
            <motion.path
              d="M 50 5 H 950"
              stroke="url(#lineGradient)"
              strokeWidth="2"
              strokeDasharray="8,8"
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--gold)" />
                <stop offset="50%" stopColor="var(--rose)" />
                <stop offset="100%" stopColor="var(--gold)" />
              </linearGradient>
            </defs>
          </svg>

          <div className="process-flex">
            {steps.map((step, idx) => {
              const delay = idx * 0.4;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.8, delay }}
                  className="step-card"
                >
                  {/* Large Watermark Number Background */}
                  <div className="num-watermark">{step.num}</div>

                  {/* Micro-tag */}
                  <span className="step-microtag">{step.microTag}</span>

                  {/* Floating Icon Badge */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.5,
                    }}
                    className="step-icon-badge"
                  >
                    {step.icon}
                  </motion.div>

                  {/* Title */}
                  <h3 className="step-title">{step.title}</h3>

                  {/* Explainer */}
                  <p className="step-desc">{step.desc}</p>

                  {/* Monospace Reassurance Microcopy */}
                  <div className="step-reassurance">{step.support}</div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="process-mobile-container">
          <div className="vertical-timeline-line">
            <motion.div
              initial={{ height: "0%" }}
              animate={isInView ? { height: "100%" } : { height: "0%" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="vertical-line-progress"
            />
          </div>

          <div className="process-vertical-stack">
            {steps.map((step, idx) => {
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.6, delay: idx * 0.3 }}
                  className="mobile-step-row"
                >
                  {/* Left Column (Icon + Badge) */}
                  <div className="mobile-left-column">
                    <div className="mobile-icon-badge">
                      {step.icon}
                    </div>
                  </div>

                  {/* Right Column (Content) */}
                  <div className="mobile-content-column">
                    <span className="step-microtag">{step.microTag}</span>
                    <h3 className="step-title" style={{ marginTop: "4px" }}>
                      <span className="mobile-num-prefix">{step.num} · </span>
                      {step.title}
                    </h3>
                    <p className="step-desc" style={{ margin: "8px 0" }}>{step.desc}</p>
                    <div className="step-reassurance">{step.support}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Closing urgency CTA element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="closing-cta-area"
        >
          <h4 className="closing-headline">That's it. That's the whole process.</h4>
          <a
            href="https://wa.me/919901708569?text=Hi!%2520I%2520would%2520like%2520to%2520start%2520a%2520celebration%2520booking%2520setup!%2520✨"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-start-process"
          >
            <span>Start Step 1 — Message Us</span>
            <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>

      <style jsx>{`
        /* Desktop layout */
        .process-desktop-container {
          position: relative;
          margin-bottom: 70px;
          display: block;
        }

        .connecting-line-svg {
          position: absolute;
          top: 80px;
          left: 0;
          width: 100%;
          height: 10px;
          z-index: 1;
          pointer-events: none;
        }

        .process-flex {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 44px;
          position: relative;
          z-index: 2;
        }

        .step-card {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          background: rgba(61, 31, 51, 0.28);
          border: 1px solid rgba(242, 200, 121, 0.05);
          padding: 44px 30px;
          border-radius: 8px;
          backdrop-filter: blur(4px);
          transition: var(--transition-smooth);
        }

        .step-card:hover {
          border-color: var(--gold);
          background: rgba(61, 31, 51, 0.5);
          transform: translateY(-4px);
        }

        /* Large low-opacity watermark number */
        .num-watermark {
          position: absolute;
          top: -24px;
          font-family: 'Fraunces', serif;
          font-size: 3.5rem;
          font-weight: 700;
          color: var(--gold);
          opacity: 0.08;
          z-index: 1;
        }

        .step-microtag {
          font-family: 'Space Mono', monospace;
          font-size: 0.68rem;
          text-transform: uppercase;
          color: var(--rose);
          font-weight: 700;
          letter-spacing: 0.05em;
          margin-bottom: 12px;
          display: inline-block;
          z-index: 2;
        }

        /* Circular gradient icon */
        .step-icon-badge {
          background: linear-gradient(135deg, var(--gold) 0%, var(--rose) 100%);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
          box-shadow: 0 4px 12px rgba(199, 93, 77, 0.25);
          z-index: 2;
        }

        .step-title {
          font-family: 'Fraunces', serif;
          font-size: 1.25rem;
          color: var(--ivory);
          margin-bottom: 12px;
          font-weight: 600;
          z-index: 2;
        }

        .step-desc {
          font-size: 0.88rem;
          color: var(--ivory-dim);
          line-height: 1.6;
          margin-bottom: 20px;
          max-width: 240px;
          z-index: 2;
        }

        /* Monospace Reassurance text */
        .step-reassurance {
          font-family: 'Space Mono', monospace;
          font-size: 0.72rem;
          color: var(--gold);
          font-weight: 700;
          border-top: 1px solid rgba(247, 237, 228, 0.08);
          padding-top: 12px;
          width: 100%;
          z-index: 2;
        }

        /* Closing Urgency area */
        .closing-cta-area {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 20px;
          margin-top: 60px;
        }

        .closing-headline {
          font-family: 'Fraunces', serif;
          font-size: 1.35rem;
          color: var(--ivory);
          font-weight: 500;
        }

        .btn-start-process {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: var(--gold);
          color: var(--curtain-dark);
          padding: 15px 36px;
          border-radius: 4px;
          font-weight: 700;
          font-size: 0.92rem;
          box-shadow: 0 4px 14px rgba(242, 200, 121, 0.25);
          transition: var(--transition-smooth);
        }

        .btn-start-process:hover {
          background: #f7d894;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(242, 200, 121, 0.45);
        }

        /* Mobile containers layout */
        .process-mobile-container {
          display: none;
          position: relative;
          padding-left: 28px;
        }

        .vertical-timeline-line {
          position: absolute;
          left: 20px;
          top: 10px;
          bottom: 10px;
          width: 2px;
          background: rgba(247, 237, 228, 0.08);
        }

        .vertical-line-progress {
          width: 100%;
          background: linear-gradient(180deg, var(--gold) 0%, var(--rose) 50%, var(--gold) 100%);
        }

        /* Toggle desktop/mobile process containers */
        @media (max-width: 880px) {
          .process-desktop-container {
            display: none;
          }
          .process-mobile-container {
            display: block;
          }
          .process-vertical-stack {
            display: flex;
            flex-direction: column;
            gap: 40px;
          }
          .mobile-step-row {
            display: flex;
            gap: 20px;
            position: relative;
          }
          .mobile-left-column {
            position: relative;
            z-index: 2;
          }
          .mobile-icon-badge {
            background: linear-gradient(135deg, var(--gold) 0%, var(--rose) 100%);
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 10px rgba(199, 93, 77, 0.2);
            margin-left: -19px; /* Centered along the vertical 2px line */
          }
          .mobile-num-prefix {
            font-family: 'Space Mono', monospace;
            font-size: 1rem;
            color: var(--gold);
            font-weight: 700;
          }
          .mobile-content-column {
            flex-grow: 1;
            background: rgba(61, 31, 51, 0.28);
            border: 1px solid rgba(242, 200, 121, 0.05);
            padding: 24px;
            border-radius: 8px;
          }
          .step-desc {
            max-width: 100%;
            margin-bottom: 12px;
          }
          .step-reassurance {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
