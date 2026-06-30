"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Info, ArrowRight } from "lucide-react";

export default function PricingTiers() {
  const tiers = [
    {
      id: "starter",
      name: "Starter Surprise",
      price: "199",
      tag: "For small, sweet moments",
      line: "A beautiful surprise without the big spend.",
      desc: "Perfect for a small surprise, a quick celebration, or testing us out.",
      features: [
        "Mini balloon table-top arrangement",
        "1 personalized celebration banner",
        "LED fairy light strand",
        "1 photo-prop board",
        "Setup & breakdown included",
      ],
      cta: "Book the Starter",
      popular: false,
      btnStyle: "ghost",
      checkmarkColor: "rgba(199, 93, 77, 0.2)",
    },
    {
      id: "premium",
      name: "Premium Celebration",
      price: "2,999",
      tag: "For birthdays, dates & milestones",
      line: "Full styling for a celebration that actually feels special.",
      desc: "Our most-booked package — ideal for birthdays, anniversaries, and date nights.",
      cumulative: "Everything in Starter, plus:",
      features: [
        "Full themed balloon backdrop/arch",
        "Private theatre screening slot (2 hrs) OR candlelight dinner setup",
        "LED number/name lights",
        "Photo corner with props",
        "Choice of 3 color themes",
      ],
      cta: "Book Premium",
      popular: true,
      btnStyle: "gold",
      checkmarkColor: "rgba(242, 200, 121, 0.3)",
    },
    {
      id: "luxe",
      name: "Luxe Experience",
      price: "4,999",
      tag: "For proposals & big milestones",
      line: "Maximum styling for moments you'll remember forever.",
      desc: "Best for proposals, milestone anniversaries, and large celebrations.",
      cumulative: "Everything in Premium, plus:",
      features: [
        "Fully custom theme design (your colors, your story)",
        "Rose petal path / premium floral styling",
        "Extended setup (outdoor or larger spaces)",
        "Priority same-week booking slot",
        "Dedicated styling consultation call",
      ],
      cta: "Book Luxe",
      popular: false,
      btnStyle: "dark",
      checkmarkColor: "rgba(61, 31, 51, 0.45)",
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const getCardVariants = (isPopular) => ({
    hidden: { opacity: 0, y: 50, scale: isPopular ? 1.01 : 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: isPopular ? 1.05 : 1,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 15,
      },
    },
  });

  const badgeVariants = {
    hidden: { scale: 0, opacity: 0 },
    show: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 12,
        delay: 0.8,
      },
    },
  };

  const checkmarkVariants = {
    hidden: { scale: 0 },
    show: {
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 15,
      },
    },
  };

  return (
    <section id="pricing" style={{ padding: "120px 0", background: "var(--ivory)" }}>
      <div className="wrap">
        {/* Section Header */}
        <div className="section-head text-center" style={{ maxWidth: "650px", margin: "0 auto 60px", textAlign: "center" }}>
          <span className="eyebrow">Simple, Honest Pricing</span>
          <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: "var(--curtain-dark)", marginTop: "10px" }}>
            Choose your level of celebration
          </h2>
          <p style={{ marginTop: "14px", fontSize: "1.05rem" }}>
            No hidden charges, no vague quotes — pick a tier and know exactly what you're getting.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="pricing-grid"
        >
          {tiers.map((tier) => {
            const isPopular = tier.popular;

            return (
              <motion.div
                key={tier.id}
                variants={getCardVariants(isPopular)}
                className={`pricing-card-wrapper ${tier.id}-wrapper`}
              >
                <motion.div
                  whileHover={{
                    y: -6,
                    scale: isPopular ? 1.07 : 1.02,
                    boxShadow: isPopular
                      ? "0 30px 60px rgba(199, 93, 77, 0.25)"
                      : "0 20px 40px rgba(61, 31, 51, 0.12)",
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`pricing-card ${isPopular ? "premium" : ""}`}
                >
                  {/* Most Popular Ribbon Overlapping Edge */}
                  {isPopular && (
                    <motion.span
                      variants={badgeVariants}
                      className="popular-badge"
                    >
                      ✦ Most Popular
                    </motion.span>
                  )}

                  {/* Card Header */}
                  <div className="card-header">
                    <span className="tier-tag">{tier.tag}</span>
                    <h3 className="tier-name">{tier.name}</h3>
                    <p className="tier-line">{tier.line}</p>

                    {/* Serif Price display with superscript symbol */}
                    <div className="price-box">
                      <span className="currency-sup">₹</span>
                      <span className="price-amount">{tier.price}</span>
                      {tier.id === "luxe" && <span className="onwards-lbl">onwards</span>}
                    </div>
                  </div>

                  <hr className="divider-line" />

                  {/* Card Body & Features */}
                  <div className="card-body">
                    {tier.cumulative && (
                      <div className="cumulative-label">{tier.cumulative}</div>
                    )}

                    <ul className="features-list">
                      {tier.features.map((feat, idx) => (
                        <li key={idx} className="feature-item">
                          <motion.span
                            variants={checkmarkVariants}
                            className="check-icon-badge"
                            style={{ background: tier.checkmarkColor }}
                          >
                            <Check size={12} strokeWidth={3} />
                          </motion.span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action CTA Button */}
                  <div className="card-action">
                    <a
                      href="#book"
                      className={`btn-cta btn-${tier.btnStyle}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const formNotes = document.getElementById("notes");
                        if (formNotes) {
                          formNotes.value = `Hi Cherish Bang Celebrations! I would like to book the "${tier.name}" (${tier.price}) package! ✨`;
                        }
                        const formPackage = document.getElementById("package");
                        if (formPackage) {
                          // Match dropdown selections
                          if (tier.id === "starter") formPackage.value = "Birthday Decor"; // closest selector
                          if (tier.id === "premium") formPackage.value = "Private Theatre Screening";
                          if (tier.id === "luxe") formPackage.value = "Proposal Setup";
                        }
                        const bookSection = document.getElementById("book");
                        if (bookSection) {
                          bookSection.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                    >
                      {tier.cta}
                    </a>
                    <p className="reassurance-text">{tier.desc}</p>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom trust notes & Custom Quote bar */}
        <div className="pricing-bottom-trust-area">
          <div className="trust-note-line">
            <Info size={14} style={{ color: "var(--rose)", flexShrink: 0 }} />
            <span>All prices include setup, styling, and breakdown — no surprise charges at checkout.</span>
          </div>

          <a
            href="https://wa.me/919901708569?text=Hi!%2520I%2520need%2520a%2520custom%252520quote%2520for%2520a%2520large%2520outdoor%2520event%2520celebration%2520in%2520Bangalore%2520✨"
            target="_blank"
            rel="noopener noreferrer"
            className="custom-quote-banner"
          >
            <span>Need something bigger? Outdoor &amp; large-event setups styled on custom quote</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </div>

      <style jsx>{`
        /* Pricing Grid spacing */
        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          align-items: stretch;
          margin-top: 50px;
          padding-top: 20px;
        }

        .pricing-card-wrapper {
          height: 100%;
        }

        .pricing-card {
          background: #ffffff;
          border: 1px solid #ecdfd5;
          border-radius: 10px;
          padding: 44px 34px;
          height: 100%;
          display: flex;
          flex-direction: column;
          position: relative;
          box-shadow: var(--shadow-premium);
        }

        /* Elevated visual style for Premium card */
        .pricing-card.premium {
          border: 2px solid var(--rose);
          background: linear-gradient(180deg, #ffffff 0%, rgba(242, 200, 121, 0.08) 100%);
          box-shadow: 0 20px 40px rgba(199, 93, 77, 0.1);
        }

        /* Overlapping Pill Badge for Premium */
        .popular-badge {
          position: absolute;
          top: -14px;
          left: 50%;
          transform: translateX(-50%);
          background: var(--rose);
          color: var(--white);
          font-family: 'Space Mono', monospace;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 5px 16px;
          border-radius: 30px;
          box-shadow: 0 6px 14px rgba(199, 93, 77, 0.28);
          z-index: 5;
          white-space: nowrap;
        }

        /* Card Header */
        .card-header {
          display: flex;
          flex-direction: column;
          margin-bottom: 24px;
        }

        .tier-tag {
          font-family: 'Space Mono', monospace;
          font-size: 0.65rem;
          text-transform: uppercase;
          color: var(--rose);
          font-weight: 700;
          letter-spacing: 0.08em;
          margin-bottom: 8px;
        }

        .tier-name {
          font-family: 'Fraunces', serif;
          font-size: 1.45rem;
          color: var(--curtain-dark);
          font-weight: 700;
          margin-bottom: 6px;
          line-height: 1.2;
        }

        .tier-line {
          font-size: 0.82rem;
          color: var(--text-muted);
          line-height: 1.4;
          margin-bottom: 20px;
        }

        /* Large price styling */
        .price-box {
          display: flex;
          align-items: flex-start;
          margin-top: auto;
        }

        .currency-sup {
          font-family: 'Fraunces', serif;
          font-size: 1.6rem;
          font-weight: 600;
          color: var(--curtain-dark);
          margin-top: 4px;
          margin-right: 2px;
        }

        .price-amount {
          font-family: 'Fraunces', serif;
          font-size: 3.2rem;
          font-weight: 700;
          color: var(--curtain-dark);
          line-height: 1;
        }

        .onwards-lbl {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 500;
          margin-left: 6px;
          align-self: flex-end;
          margin-bottom: 6px;
        }

        .divider-line {
          border: none;
          height: 1px;
          background: #ecdfd5;
          margin-bottom: 28px;
        }

        /* Card Body & Inclusions list */
        .card-body {
          flex-grow: 1;
          margin-bottom: 34px;
        }

        .cumulative-label {
          font-size: 0.82rem;
          font-style: italic;
          color: var(--text-muted);
          margin-bottom: 14px;
        }

        .features-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: 0.88rem;
          color: var(--text-dark);
          line-height: 1.4;
        }

        .check-icon-badge {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          color: var(--rose);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }

        /* Elevating Premium checkbox color */
        .premium .check-icon-badge {
          color: var(--wine);
        }

        /* Button CTA styling */
        .card-action {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .btn-cta {
          display: block;
          width: 100%;
          text-align: center;
          padding: 14px;
          border-radius: 4px;
          font-weight: 700;
          font-size: 0.9rem;
          letter-spacing: 0.02em;
          transition: var(--transition-smooth);
        }

        .btn-ghost {
          border: 1px solid var(--rose);
          background: transparent;
          color: var(--rose);
        }

        .btn-ghost:hover {
          background: var(--rose);
          color: var(--white);
          transform: translateY(-2px);
        }

        .btn-gold {
          background: var(--gold);
          color: var(--curtain-dark);
          border: 1px solid var(--gold);
          box-shadow: 0 4px 14px rgba(242, 200, 121, 0.25);
        }

        .btn-gold:hover {
          background: #f7d894;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(242, 200, 121, 0.45);
        }

        .btn-dark {
          background: var(--wine);
          color: var(--white);
          border: 1px solid var(--wine);
          box-shadow: 0 4px 14px rgba(61, 31, 51, 0.2);
        }

        .btn-dark:hover {
          background: var(--curtain-dark);
          border-color: var(--curtain-dark);
          color: var(--gold);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(31, 15, 26, 0.35);
        }

        .reassurance-text {
          font-size: 0.78rem;
          color: var(--text-muted);
          line-height: 1.4;
          text-align: center;
        }

        /* Bottom notes bar */
        .pricing-bottom-trust-area {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          margin-top: 50px;
          max-width: 900px;
          margin-left: auto;
          margin-right: auto;
        }

        .trust-note-line {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          color: var(--text-dark);
          font-weight: 500;
          text-align: center;
        }

        .custom-quote-banner {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: rgba(61, 31, 51, 0.04);
          border: 1px solid rgba(61, 31, 51, 0.08);
          padding: 14px 28px;
          border-radius: 6px;
          font-size: 0.85rem;
          font-family: 'Space Mono', monospace;
          color: var(--wine);
          font-weight: 700;
          transition: var(--transition-smooth);
          width: 100%;
          text-align: center;
        }

        .custom-quote-banner:hover {
          background: var(--wine);
          color: var(--white);
          border-color: var(--wine);
          transform: translateY(-2px);
        }

        /* Mobile Layout Ordering (Premium first, then Luxe, then Starter) */
        @media (max-width: 768px) {
          .pricing-grid {
            grid-template-columns: 1fr;
            gap: 40px;
            max-width: 480px;
            margin-left: auto;
            margin-right: auto;
          }

          /* Explicit flex reordering on mobile */
          .premium-wrapper {
            order: 1;
          }
          .luxe-wrapper {
            order: 2;
          }
          .starter-wrapper {
            order: 3;
          }

          .pricing-card.premium {
            transform: scale(1) !important; /* Reset scale for clean vertical stack */
          }
        }
      `}</style>
    </section>
  );
}
