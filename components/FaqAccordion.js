"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FaqAccordion() {
  const faqs = [
    {
      q: "Is ₹199 really the starting price?",
      a: "Yes — genuinely. Our Starter Surprise package at ₹199 includes a mini balloon table-top arrangement, a personalized celebration banner, an LED fairy light strand, and a photo-prop board. It is fully set up and broken down by us on site. It is smaller in scale than our Premium or Luxe packages, but every bit as styled.",
    },
    {
      q: "Can I customize the theme and colors?",
      a: "Always. From the Premium tier upward, you choose your color palette and theme — we don't believe in one-size-fits-all decor. Tell us your vision (or send us a Pinterest board) and we will style the entire venue around it.",
    },
    {
      q: "How far in advance should I book?",
      a: "As little as a few days, in most cases. We keep our calendar tight specifically so we can take short-notice, same-week bookings — though for proposals or larger outdoor events, booking 1-2 weeks ahead gives us more room to perfect the details.",
    },
    {
      q: "Do you travel outside Hesaraghatta?",
      a: "Yes, we cover most of Bangalore for outdoor and larger setups — travel charges may apply depending on the distance. Message us your location and we will confirm availability and any additional cost upfront, with no surprises.",
    },
    {
      q: "What exactly is included in \"setup\"?",
      a: "Everything — we arrive before your scheduled time, decorate the full space according to your package, and return afterward to clean up and remove all decor. You never have to lift a finger before or after.",
    },
  ];

  // First item open by default
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faqs" style={{ padding: "120px 0", background: "var(--ivory)", color: "var(--curtain-dark)" }}>
      <div className="wrap">
        {/* Section Header */}
        <div className="section-head text-center" style={{ maxWidth: "600px", margin: "0 auto 60px", textAlign: "center" }}>
          <span className="eyebrow" style={{ color: "var(--rose)" }}>Questions, Answered</span>
          <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: "var(--curtain-dark)", marginTop: "10px" }}>
            Still deciding? Here's what people usually ask
          </h2>
          <p style={{ color: "var(--text-muted)", marginTop: "14px", fontSize: "1.05rem" }}>
            Can't find your answer here? Just message us on WhatsApp — we reply fast.
          </p>
        </div>

        {/* FAQ Accordion List (Airy, document-like, no boxes) */}
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div key={index} className="faq-item">
                <button
                  className="faq-trigger"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-question">{faq.q}</span>

                  {/* Plus rotating 45 deg into × */}
                  <div className="faq-icon-wrapper">
                    <motion.svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    >
                      <path
                        d="M7 1 V13 M1 7 H13"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </motion.svg>
                  </div>
                </button>

                {/* Collapsible Area with Auto Height */}
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="faq-content">
                    <p className="faq-answer">{faq.a}</p>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .faq-list {
          max-width: 720px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
        }

        .faq-item {
          border-bottom: 1px solid #e9d9cd;
          padding: 8px 0;
        }

        .faq-item:first-child {
          border-top: 1px solid #e9d9cd;
        }

        .faq-trigger {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 24px 10px;
          background: none;
          border: none;
          color: var(--curtain-dark);
          text-align: left;
          cursor: pointer;
          transition: color 0.3s ease;
          font-family: 'Fraunces', serif;
          font-weight: 500;
          font-size: 1.15rem;
        }

        .faq-trigger:hover {
          color: var(--rose);
        }

        .faq-question {
          padding-right: 30px;
          line-height: 1.35;
        }

        .faq-icon-wrapper {
          color: var(--rose);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(199, 93, 77, 0.05);
          flex-shrink: 0;
          transition: var(--transition-smooth);
        }

        .faq-trigger:hover .faq-icon-wrapper {
          background: var(--rose);
          color: var(--white);
        }

        .faq-content {
          padding: 0 10px 24px;
        }

        .faq-answer {
          font-family: 'Work Sans', sans-serif;
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.65;
          max-width: 660px;
        }

        @media (max-width: 640px) {
          .faq-trigger {
            padding: 18px 4px;
            font-size: 1.05rem;
          }
          .faq-content {
            padding: 0 4px 18px;
          }
          .faq-answer {
            font-size: 0.9rem;
          }
        }
      `}</style>
    </section>
  );
}
