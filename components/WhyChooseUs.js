"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Check, Palette, Zap, MapPin } from "lucide-react";

// Inline Instagram Icon for absolute reliability
const InstagramIcon = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function WhyChooseUs() {
  const cards = [
    {
      num: "01",
      title: "Affordable Without Compromise",
      desc: "Packages start at just ₹199 — real physical styling elements and professional design blueprints, not a bait-and-switch starting price.",
      icon: <Sparkles size={20} style={{ color: "var(--white)" }} />,
      link: null,
    },
    {
      num: "02",
      title: "Fully Managed, Zero Hassle",
      desc: "We handle setup and breakdown completely. You arrive, celebrate, take gorgeous photos, and walk away — we clean up the rest.",
      icon: <Check size={20} style={{ color: "var(--white)" }} />,
      link: null,
    },
    {
      num: "03",
      title: "Themes Made For You",
      desc: "No cookie-cutter copy-paste decor. Every setup is styled around your favorite colors, your milestone occasion, and your space.",
      icon: <Palette size={20} style={{ color: "var(--white)" }} />,
      link: null,
    },
    {
      num: "04",
      title: "Book This Week, Celebrate This Week",
      desc: "No three-week waitlists or endless back-and-forth planning. Most bookings are locked, styled, and delivered in days.",
      icon: <Zap size={20} style={{ color: "var(--white)" }} />,
      link: null,
    },
    {
      num: "05",
      title: "Right Here in Hesaraghatta",
      desc: "We are based locally, not a stretched-thin city agency. We know this neighborhood, arrive early, and respond instantly.",
      icon: <MapPin size={20} style={{ color: "var(--white)" }} />,
      link: null,
    },
    {
      num: "06",
      title: "Every Photo Is a Real Event",
      desc: "No stock photos. Check our Instagram — every setup you see is a real event styled for a real local client. Tap to follow us.",
      icon: <InstagramIcon size={20} style={{ color: "var(--white)" }} />,
      link: "https://www.instagram.com/cherish_bang_celebrations",
    },
  ];

  // Motion animation definitions
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.96 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15,
      },
    },
  };

  const iconVariants = {
    hidden: { scale: 0.6, rotate: -25 },
    show: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 15,
        delay: 0.2,
      },
    },
  };

  return (
    <section
      style={{
        padding: "120px 0",
        background: "var(--curtain-dark)",
        color: "var(--ivory)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="wrap">
        {/* Section Header */}
        <div className="section-head text-center" style={{ maxWidth: "650px", margin: "0 auto 60px", textAlign: "center" }}>
          <span className="eyebrow" style={{ color: "var(--gold)" }}>Why People Choose Us</span>
          <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: "var(--ivory)", marginTop: "10px" }}>
            Six reasons your celebration is in good hands
          </h2>
          <p style={{ color: "var(--ivory-dim)", marginTop: "14px", fontSize: "1.05rem" }}>
            We built this business around the things other decorators in Bangalore don't bother getting right.
          </p>
        </div>

        {/* Objection-Killing Stagger Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="why-grid"
        >
          {cards.map((card, i) => {
            const CardWrapper = card.link ? "a" : "div";
            const extraProps = card.link
              ? { href: card.link, target: "_blank", rel: "noopener noreferrer" }
              : {};

            // Alternating offsets to create dynamic rhythm (masonry-light offset feel)
            const isOffsetColumn = i % 2 === 1;

            return (
              <motion.div
                key={i}
                variants={cardVariants}
                style={{
                  height: "100%",
                }}
              >
                <motion.div
                  whileHover={{
                    y: -6,
                    borderColor: "var(--gold)",
                    boxShadow: "0 20px 40px rgba(61, 31, 51, 0.35)",
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                  className={`diff-card-inner ${isOffsetColumn ? "offset-column" : ""}`}
                >
                  <CardWrapper {...extraProps} className="card-link-container">
                    <div className="card-top-row">
                      {/* Monospace Index Number */}
                      <span className="card-index">{card.num}</span>

                      {/* Icon Badge with Gradient Backing */}
                      <motion.div variants={iconVariants} className="icon-badge">
                        {card.icon}
                      </motion.div>
                    </div>

                    <h3 className="card-title">{card.title}</h3>
                    <p className="card-desc">{card.desc}</p>
                  </CardWrapper>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <style jsx>{`
        .why-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
          align-items: stretch;
        }

        .diff-card-inner {
          background: rgba(61, 31, 51, 0.38);
          border: 1px solid rgba(242, 200, 121, 0.12);
          padding: 34px 28px;
          border-radius: 8px;
          height: 100%;
          display: flex;
          flex-direction: column;
          position: relative;
          cursor: default;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
        }

        .diff-card-inner:hover {
          background: rgba(61, 31, 51, 0.6);
        }

        /* Offset grid light masonry look on desktop */
        @media (min-width: 880px) {
          .offset-column {
            transform: translateY(20px);
          }
        }

        .card-link-container {
          display: flex;
          flex-direction: column;
          height: 100%;
          text-decoration: none;
          color: inherit;
        }

        .card-top-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }

        .card-index {
          font-family: 'Space Mono', monospace;
          font-size: 0.8rem;
          color: var(--rose);
          font-weight: 700;
          letter-spacing: 0.05em;
        }

        /* Circular gradient icon wrapper */
        .icon-badge {
          background: linear-gradient(135deg, var(--gold) 0%, var(--rose) 100%);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(199, 93, 77, 0.25);
        }

        .card-title {
          font-family: 'Fraunces', serif;
          font-size: 1.25rem;
          color: var(--ivory);
          margin-bottom: 12px;
          font-weight: 600;
          line-height: 1.3;
        }

        .card-desc {
          font-size: 0.9rem;
          color: var(--ivory-dim);
          line-height: 1.6;
        }

        @media (max-width: 960px) {
          .why-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }
        }

        @media (max-width: 640px) {
          .why-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .diff-card-inner {
            padding: 24px;
          }
        }
      `}</style>
    </section>
  );
}
