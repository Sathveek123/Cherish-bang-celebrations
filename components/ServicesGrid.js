"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Check } from "lucide-react";

export default function ServicesGrid() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedService, setSelectedService] = useState(null);

  const tabs = [
    { id: "all", label: "All" },
    { id: "indoor", label: "Indoor" },
    { id: "outdoor", label: "Outdoor" },
    { id: "romantic", label: "Romantic" },
    { id: "kids & family", label: "Kids & Family" },
    { id: "gifting", label: "Gifting" },
  ];

  const services = [
    {
      id: 1,
      num: "01",
      title: "Private Theatre Screening",
      tag: "Indoor · Romantic",
      desc: "Your own screen, surround sound, and lounge seating for a movie night that feels like a date.",
      price: "Starts at ₹2,999",
      image: "/images/private_theatre.png",
      categories: ["all", "indoor", "romantic"],
      inclusions: [
        "Private theater slot hire (3 hours)",
        "Premium HD screen & surround sound",
        "Plush love-seat reclining sofas",
        "Ambient room light decoration",
        "Cozy rug & cushion setup",
      ],
    },
    {
      id: 2,
      num: "02",
      title: "Birthday Decor",
      tag: "Indoor · Kids & Family",
      desc: "Themed balloon backdrops, LED number lights, and a photo corner built for the birthday star.",
      price: "Starts at ₹3,499",
      image: "/images/birthday_decor.png",
      categories: ["all", "indoor", "kids & family"],
      inclusions: [
        "Deluxe balloon arch backdrop (80+ balloons)",
        "LED numeric/name sign setup",
        "Happy Birthday foil banner",
        "Thematic floor decor props",
        "Setup & breakdown logistics handled",
      ],
    },
    {
      id: 3,
      num: "03",
      title: "Proposal Setup",
      tag: "Romantic",
      desc: "Fairy-lit corners, rose petal paths, and a ring moment styled exactly how you imagined it.",
      price: "Starts at ₹4,999",
      image: "/images/proposal_setup.png",
      categories: ["all", "romantic"],
      inclusions: [
        "Romantic outdoor or indoor cabana canopy",
        "Grand rose petal walkway path",
        "Candle jars & string uplights lining",
        "'Marry Me' neon sign board hire",
        "Special background music setup coordinate",
      ],
    },
    {
      id: 4,
      num: "04",
      title: "Baby Shower",
      tag: "Indoor",
      desc: "Pastel florals and balloon arches to celebrate the parents-to-be in soft, dreamy style.",
      price: "Starts at ₹3,999",
      image: "/images/baby_shower.png",
      categories: ["all", "indoor"],
      inclusions: [
        "Pastel balloon arch backdrop (cream & blush)",
        "Elegant floral bouquet arrangements",
        "'Oh Baby' or parents name banner",
        "Dessert table styling props",
        "Full delivery, setup, and cleanup",
      ],
    },
    {
      id: 5,
      num: "05",
      title: "Candlelight Dinner",
      tag: "Romantic",
      desc: "A private table for two under fairy lights — for anniversaries, or just because you can.",
      price: "Starts at ₹2,799",
      image: "/images/candlelight_dinner.png",
      categories: ["all", "romantic"],
      inclusions: [
        "Private table & chairs styling",
        "Fairy-lit overhead arch canopy",
        "Flickering candles & rose petals setting",
        "Premium crockery & glass sets",
        "Custom menu catering coordinate options",
      ],
    },
    {
      id: 6,
      num: "06",
      title: "Anniversary & Outdoor Celebrations",
      tag: "Outdoor",
      desc: "Garden and terrace setups with full decor, seating, and lighting for bigger gatherings.",
      price: "Custom Quote",
      image: "/images/outdoor_celebration.png",
      categories: ["all", "outdoor"],
      inclusions: [
        "Complete lawn or terrace styled layout",
        "Boho-style floor low seating & tables",
        "Hanging fairy lights strings grids",
        "Surround sound speaker system coordinate",
        "Dedicated supervisor on-site",
      ],
    },
    {
      id: 7,
      num: "07",
      title: "Gift Hampers & Surprise Boxes",
      tag: "Gifting",
      desc: "Curated hampers with flowers, candles, and treats — delivered or added to any setup.",
      price: "Starts at ₹799",
      image: "/images/gift_hamper.png",
      categories: ["all", "gifting"],
      inclusions: [
        "Premium wooden crate packaging",
        "Fresh rose bouquet or floral bunch",
        "Scented candles & handmade chocolates",
        "Custom photo prints timeline thread",
        "Deliveries inside Hesaraghatta coordinate",
      ],
    },
    {
      id: 8,
      num: "08",
      title: "Kids' Theme Parties",
      tag: "Kids & Family",
      desc: "Superhero, princess, or jungle themes — full decor that makes kids' birthdays unforgettable.",
      price: "Starts at ₹2,499",
      image: "/images/birthday_decor.png",
      categories: ["all", "kids & family"],
      inclusions: [
        "Themed cartoon cutouts & backdrops",
        "Colorful matched balloon pillars",
        "Welcome name board on stand",
        "Kids low height seating setup",
        "Special cake table styling",
      ],
    },
  ];

  // Filtering cards based on selected tab
  const filteredServices = services.filter((svc) =>
    svc.categories.includes(activeTab)
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 90,
        damping: 15,
      },
    },
  };

  return (
    <section id="services" style={{ padding: "120px 0", background: "var(--ivory)" }}>
      <div className="wrap">
        {/* Section Header */}
        <div className="section-head">
          <span className="eyebrow">Our Signature Setups</span>
          <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: "var(--curtain-dark)", marginTop: "10px" }}>
            Eight ways to celebrate, all styled by us
          </h2>
          <p style={{ maxWidth: "600px", marginTop: "14px", fontSize: "1.05rem" }}>
            Pick the moment you're celebrating — we'll handle the rest, from setup to breakdown.
          </p>
        </div>

        {/* Custom Filters pill-row */}
        <div className="filters-container">
          <div className="filters-track">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`filter-tab ${isActive ? "active" : ""}`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="active-pill-bg"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid (desktop) / Carousel (mobile) */}
        <motion.div
          key={activeTab}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="services-grid"
        >
          {filteredServices.map((svc) => {
            const isCustomQuote = svc.price === "Custom Quote";

            return (
              <motion.div
                key={svc.id}
                variants={cardVariants}
                className="svc-card-wrapper"
              >
                <div
                  className="svc-card"
                  onClick={() => setSelectedService(svc)}
                >
                  {/* Aspect Ratio 4:5 image block */}
                  <div className="svc-img-box">
                    <Image
                      src={svc.image}
                      alt={svc.title}
                      fill
                      sizes="(max-width: 768px) 85vw, (max-width: 1200px) 50vw, 33vw"
                      style={{ objectFit: "cover" }}
                      className="svc-card-img"
                    />

                    {/* Float tag pill on top-left */}
                    <div className="svc-tag-pill">
                      <span>{svc.tag}</span>
                    </div>
                  </div>

                  {/* Text Footer 30% */}
                  <div className="svc-footer-content">
                    <h3 className="svc-title">{svc.title}</h3>
                    <p className="svc-desc">{svc.desc}</p>
                    <div className="svc-footer-price-row">
                      {isCustomQuote ? (
                        <span className="price-badge-quote">Get a Quote</span>
                      ) : (
                        <span className="price-val">{svc.price}</span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Lightweight Drawer Modal for Service Details */}
      <AnimatePresence>
        {selectedService && (
          <div className="modal-overlay" onClick={() => setSelectedService(null)}>
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="modal-box"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="close-modal-btn"
                onClick={() => setSelectedService(null)}
                aria-label="Close details"
              >
                <X size={20} />
              </button>

              <div className="modal-columns">
                {/* Visual */}
                <div className="modal-visual">
                  <div className="modal-img-container">
                    <Image
                      src={selectedService.image}
                      alt={selectedService.title}
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                </div>

                {/* Details */}
                <div className="modal-text-details">
                  <span className="modal-tag">{selectedService.tag}</span>
                  <h3 className="modal-title">{selectedService.title}</h3>
                  <p className="modal-desc">{selectedService.desc}</p>

                  <div className="modal-inclusions-box">
                    <h4 className="inclusions-title">What is Included:</h4>
                    <ul className="inclusions-list">
                      {selectedService.inclusions.map((item, idx) => (
                        <li key={idx} className="inclusion-item">
                          <Check size={14} style={{ color: "var(--rose)", marginRight: "8px", flexShrink: 0 }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="modal-footer-cta-row">
                    <div>
                      <div className="modal-price-label">Pricing starts at</div>
                      <div className="modal-price-val">{selectedService.price}</div>
                    </div>
                    <a
                      href="#book"
                      className="modal-book-btn"
                      onClick={() => {
                        setSelectedService(null);
                        const formPackage = document.getElementById("package");
                        if (formPackage) {
                          formPackage.value = selectedService.title;
                        }
                        const bookSection = document.getElementById("book");
                        if (bookSection) {
                          bookSection.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                    >
                      <Calendar size={16} />
                      <span>Book Setup</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style jsx>{`
        /* Filters pill-row */
        .filters-container {
          display: flex;
          justify-content: center;
          margin-bottom: 44px;
        }

        .filters-track {
          display: flex;
          background: #ffffff;
          padding: 6px;
          border-radius: 40px;
          border: 1px solid #ecdfd5;
          box-shadow: var(--shadow-premium);
          gap: 6px;
          overflow-x: auto;
          max-width: 100%;
          scrollbar-width: none;
        }

        .filters-track::-webkit-scrollbar {
          display: none;
        }

        .filter-tab {
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-family: 'Space Mono', monospace;
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 10px 20px;
          border-radius: 30px;
          cursor: pointer;
          position: relative;
          z-index: 1;
          transition: color 0.3s ease;
          outline: none;
          white-space: nowrap;
        }

        .filter-tab.active {
          color: var(--curtain-dark);
        }

        .active-pill-bg {
          position: absolute;
          inset: 0;
          background: var(--gold);
          border-radius: 30px;
          z-index: -1;
          box-shadow: 0 4px 10px rgba(242, 200, 121, 0.25);
        }

        /* Services Grid Layout (Desktop 3 Columns) */
        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }

        .svc-card-wrapper {
          height: 100%;
        }

        .svc-card {
          background: #ffffff;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(61, 31, 51, 0.05);
          height: 100%;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .svc-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(61, 31, 51, 0.12);
        }

        /* Image box 4:5 Aspect Ratio (70%) */
        .svc-img-box {
          position: relative;
          width: 100%;
          aspect-ratio: 4/5;
          overflow: hidden;
          background: #e9d9cd;
        }

        .svc-card-img {
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) !important;
          /* Uniform gold/warm photo overlay filter applied via CSS */
          filter: sepia(12%) saturate(110%) contrast(98%);
        }

        .svc-card:hover .svc-card-img {
          transform: scale(1.06);
        }

        /* Float tag pill on top-left */
        .svc-tag-pill {
          position: absolute;
          top: 14px;
          left: 14px;
          background: rgba(31, 15, 26, 0.72);
          color: var(--gold);
          font-family: 'Space Mono', monospace;
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          padding: 4px 12px;
          border-radius: 30px;
          backdrop-filter: blur(8px);
          z-index: 5;
          border: 1px solid rgba(242, 200, 121, 0.25);
        }

        /* Text Footer (30%) */
        .svc-footer-content {
          padding: 24px 20px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .svc-title {
          font-family: 'Fraunces', serif;
          font-size: 1.15rem;
          color: var(--curtain-dark);
          margin-bottom: 8px;
          font-weight: 700;
          line-height: 1.25;
        }

        .svc-desc {
          font-size: 0.82rem;
          color: var(--text-muted);
          line-height: 1.5;
          margin-bottom: 16px;
          flex-grow: 1;
        }

        .svc-footer-price-row {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          margin-top: auto;
          padding-top: 12px;
          border-top: 1px solid #f7ede4;
        }

        .price-val {
          font-family: 'Space Mono', monospace;
          font-size: 0.88rem;
          font-weight: 700;
          color: var(--wine);
        }

        /* Custom Quote styling */
        .price-badge-quote {
          font-family: 'Space Mono', monospace;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--rose);
          border: 1px solid var(--rose);
          padding: 3px 10px;
          border-radius: 4px;
        }

        /* Lightweight Drawer Modal Overlay */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(31, 15, 26, 0.75);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 200;
          padding: 24px;
        }

        .modal-box {
          background: #ffffff;
          border-radius: 12px;
          width: 100%;
          max-width: 820px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(242, 200, 121, 0.15);
        }

        .close-modal-btn {
          position: absolute;
          top: 16px;
          right: 16px;
          background: rgba(31, 15, 26, 0.05);
          border: none;
          color: var(--curtain-dark);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: var(--transition-smooth);
        }

        .close-modal-btn:hover {
          background: var(--rose);
          color: var(--white);
        }

        .modal-columns {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
        }

        .modal-visual {
          position: relative;
          aspect-ratio: 4/5;
          width: 100%;
          background: #e9d9cd;
        }

        .modal-img-container {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .modal-text-details {
          padding: 44px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .modal-tag {
          font-family: 'Space Mono', monospace;
          font-size: 0.72rem;
          color: var(--rose);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 8px;
          display: inline-block;
        }

        .modal-title {
          font-family: 'Fraunces', serif;
          font-size: 2rem;
          color: var(--curtain-dark);
          margin-bottom: 12px;
          font-weight: 700;
          line-height: 1.15;
        }

        .modal-desc {
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 24px;
        }

        .modal-inclusions-box {
          margin-bottom: 30px;
        }

        .inclusions-title {
          font-family: 'Space Mono', monospace;
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--wine);
          margin-bottom: 12px;
          font-weight: 700;
        }

        .inclusions-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .inclusion-item {
          display: flex;
          align-items: center;
          font-size: 0.88rem;
          color: var(--text-dark);
        }

        .modal-footer-cta-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid #f4eae1;
          padding-top: 24px;
          margin-top: auto;
        }

        .modal-price-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 2px;
        }

        .modal-price-val {
          font-family: 'Fraunces', serif;
          font-size: 1.6rem;
          font-weight: 700;
          color: var(--curtain-dark);
          line-height: 1;
        }

        .modal-book-btn {
          background: var(--gold);
          color: var(--curtain-dark);
          padding: 12px 28px;
          border-radius: 4px;
          font-weight: 700;
          font-size: 0.9rem;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 4px 14px rgba(242, 200, 121, 0.25);
          transition: var(--transition-smooth);
        }

        .modal-book-btn:hover {
          background: #f7d894;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(242, 200, 121, 0.35);
        }

        /* Responsive Grid & Filters */
        @media (max-width: 960px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .modal-columns {
            grid-template-columns: 1fr;
          }
          .modal-visual {
            aspect-ratio: 16/9;
          }
          .modal-text-details {
            padding: 30px;
          }
        }

        /* Mobile Snap Scroll Restored exactly as before */
        @media (max-width: 640px) {
          .services-grid {
            display: flex !important;
            flex-direction: row !important;
            overflow-x: auto !important;
            scroll-snap-type: x mandatory !important;
            gap: 16px !important;
            padding: 10px 4px 30px !important;
            scrollbar-width: none;
            -webkit-overflow-scrolling: touch;
          }

          .services-grid::-webkit-scrollbar {
            display: none;
          }

          .svc-card-wrapper {
            min-width: 82vw !important;
            max-width: 82vw !important;
            scroll-snap-align: center !important;
          }

          .svc-card {
            border: 1px solid #ecdfd5;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(61, 31, 51, 0.05);
          }

          .svc-img-box {
            aspect-ratio: 4/5 !important; 
          }

          .svc-tag-pill {
            display: block !important;
          }

          .svc-footer-content {
            padding: 20px !important;
            text-align: left;
          }

          .svc-title {
            font-size: 1.15rem !important;
            margin-bottom: 8px !important;
            font-weight: 700 !important;
            white-space: normal;
            overflow: visible;
            text-overflow: clip;
          }

          .svc-desc {
            display: block !important;
          }

          .svc-footer-price-row {
            border-top: 1px solid #f7ede4 !important;
            padding-top: 12px !important;
            justify-content: flex-end !important;
            margin-top: auto !important;
          }

          .price-val, .price-badge-quote {
            font-size: 0.88rem !important;
          }

          .filters-container {
            justify-content: flex-start;
            overflow-x: auto;
            margin-bottom: 24px;
            padding-bottom: 4px;
            scrollbar-width: none;
          }

          .filters-track {
            box-shadow: none;
            border: none;
            background: none;
            padding: 0;
            gap: 8px;
          }

          .filter-tab {
            background: #ffffff;
            border: 1px solid #ecdfd5;
            padding: 8px 16px;
            border-radius: 20px;
          }

          .filter-tab.active {
            background: var(--gold);
            border-color: var(--gold);
          }

          .active-pill-bg {
            display: none;
          }

          .modal-overlay {
            padding: 16px;
          }

          .modal-box {
            max-height: 90vh;
            overflow-y: auto;
          }

          .modal-text-details {
            padding: 20px;
          }

          .modal-title {
            font-size: 1.5rem;
          }

          .modal-footer-cta-row {
            flex-direction: column;
            align-items: stretch;
            gap: 16px;
            text-align: center;
          }

          .modal-book-btn {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
