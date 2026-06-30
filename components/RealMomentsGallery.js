"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, ArrowRight } from "lucide-react";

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

export default function RealMomentsGallery() {
  const [filter, setFilter] = useState("all");
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const categories = [
    { id: "all", label: "All Setup" },
    { id: "theatre", label: "Theatre" },
    { id: "birthdays", label: "Birthdays" },
    { id: "proposals", label: "Proposals" },
    { id: "baby showers", label: "Baby Showers" },
    { id: "outdoor", label: "Outdoor" },
    { id: "gifting", label: "Gifting" },
  ];

  const galleryItems = [
    {
      id: 1,
      category: "proposals",
      title: "Grand Canopy Proposal",
      price: "From ₹4,999",
      img: "/images/proposal_setup.png",
      span: "tall", // tall: height span 42 (~420px)
      isRealPhoto: false,
      location: "Hesaraghatta Lawn · Jan 2026",
    },
    {
      id: 2,
      category: "theatre",
      title: "Premium Movie Date Setup",
      price: "From ₹2,999",
      img: "/images/private_theatre.png",
      span: "normal", // normal: height span 31 (~310px)
      isRealPhoto: true,
      location: "Private Screen Room · Feb 2026",
    },
    {
      id: 3,
      category: "birthdays",
      title: "Milestone Balloon Backdrop",
      price: "From ₹3,499",
      img: "/images/birthday_decor.png",
      span: "wide", // wide: width span 2, height span 31
      isRealPhoto: false,
      location: "Hurulichikanahalli Hall · Jan 2026",
    },
    {
      id: 4,
      category: "dinners",
      title: "Intimate Canopy for Two",
      price: "From ₹2,799",
      img: "/images/candlelight_dinner.png",
      span: "normal",
      isRealPhoto: true,
      location: "Terrace Deck · Feb 2026",
    },
    {
      id: 5,
      category: "baby showers",
      title: "Dreamy Pastel Arch",
      price: "From ₹3,999",
      img: "/images/baby_shower.png",
      span: "short", // short: height span 21 (~210px)
      isRealPhoto: false,
      location: "Private Home Setup · Dec 2025",
    },
    {
      id: 6,
      category: "outdoor",
      title: "Garden Birthday Canopy",
      price: "From ₹3,499",
      img: "/images/outdoor_celebration.png",
      span: "tall",
      isRealPhoto: true,
      location: "Hesaraghatta Terrace · Jan 2026",
    },
    {
      id: 7,
      category: "gifting",
      title: "Gold Theme Surprise Hamper",
      price: "From ₹799",
      img: "/images/gift_hamper.png",
      span: "short",
      isRealPhoto: false,
      location: "Boutique Surprise · Feb 2026",
    },
    {
      id: 8,
      category: "theatre",
      title: "Romantic Anniversary Screen",
      price: "From ₹2,999",
      img: "/images/private_theatre.png",
      span: "wide",
      isRealPhoto: false,
      location: "Private Screening Slot · Jan 2026",
    },
    {
      id: 9,
      category: "proposals",
      title: "Fairy-Lit Aisle Moment",
      price: "From ₹4,999",
      img: "/images/proposal_setup.png",
      span: "normal",
      isRealPhoto: true,
      location: "Lawn Aisle Setup · Dec 2025",
    },
    {
      id: 10,
      category: "birthdays",
      title: "Vibrant Jungle Kids Theme",
      price: "From ₹2,499",
      img: "/images/birthday_decor.png",
      span: "tall",
      isRealPhoto: false,
      location: "Kids Birthday Spot · Jan 2026",
    },
    {
      id: 11,
      category: "dinners",
      title: "Candlelit Terrace Dinner",
      price: "From ₹2,799",
      img: "/images/candlelight_dinner.png",
      span: "short",
      isRealPhoto: true,
      location: "Private Terrace · Feb 2026",
    },
    {
      id: 12,
      category: "baby showers",
      title: "Blush Backdrop Arch",
      price: "From ₹3,999",
      img: "/images/baby_shower.png",
      span: "normal",
      isRealPhoto: false,
      location: "Home Baby Shower · Jan 2026",
    },
    {
      id: 13,
      category: "gifting",
      title: "Handmade Polaroid Hamper",
      price: "From ₹799",
      img: "/images/gift_hamper.png",
      span: "normal",
      isRealPhoto: true,
      location: "Anniversary Gift · Feb 2026",
    },
    {
      id: 14,
      category: "outdoor",
      title: "Evening Lawn Celebration",
      price: "Custom Quote",
      img: "/images/outdoor_celebration.png",
      span: "tall",
      isRealPhoto: false,
      location: "Hesaraghatta Lawn · Jan 2026",
    },
  ];

  // Map filters. Dinners item can be shown in proposals/outdoor or all.
  const getFilterCategory = (itemCategory) => {
    if (itemCategory === "dinners") return "proposals";
    return itemCategory;
  };

  const filteredItems =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => getFilterCategory(item.category) === filter);

  return (
    <section id="gallery" style={{ padding: "120px 0", background: "var(--curtain-dark)", color: "var(--ivory)" }}>
      <div className="wrap">
        <div className="gallery-header-row">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <span className="eyebrow" style={{ color: "var(--gold)" }}>Real Moments, Real Clients</span>
            <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: "var(--ivory)", marginTop: "10px" }}>
              A peek into our last few celebrations
            </h2>
            <p style={{ color: "var(--ivory-dim)", marginTop: "14px", fontSize: "1.02rem", maxWidth: "600px" }}>
              Every setup here was styled for a real client, in real homes and venues around Hesaraghatta — not a showroom.
            </p>
          </div>

          {/* Horizontally scrollable filters pill row */}
          <div className="filters-container">
            <div className="filters-track">
              {categories.map((cat) => {
                const isActive = filter === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setFilter(cat.id)}
                    className={`filter-tab ${isActive ? "active" : ""}`}
                  >
                    {cat.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeGalleryTabUnderline"
                        className="active-pill-bg"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamic true masonry grid */}
        <motion.div layout className="gallery-grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              // Row span calculation based on masonry tag
              let rowSpan = "span 31"; // normal
              let cardHeight = 310;
              if (item.span === "tall") {
                rowSpan = "span 42";
                cardHeight = 420;
              }
              if (item.span === "short") {
                rowSpan = "span 21";
                cardHeight = 210;
              }
              if (item.span === "wide") {
                rowSpan = "span 31";
                cardHeight = 310;
              }

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={item.id}
                  className={`gallery-item ${item.span}`}
                  style={{ gridRow: rowSpan, height: `${cardHeight}px` }}
                  onClick={() => setSelectedPhoto(item)}
                >
                  <div className="item-inner-frame">
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                      style={{ objectFit: "cover" }}
                      className="gallery-img"
                    />

                    {/* Uniform gold/wine color grade overlay */}
                    <div className="color-grade-overlay" />

                    {/* Instagram Glyph corner icon if authentic UGC */}
                    {item.isRealPhoto && (
                      <div className="ig-glyph-badge" title="Authentic Instagram Post">
                        <InstagramIcon size={14} style={{ color: "var(--white)" }} />
                      </div>
                    )}

                    {/* Bottom resting gradient overlay (always visible ~25% height) */}
                    <div className="resting-overlay">
                      <span className="resting-tag">{item.category}</span>
                    </div>

                    {/* Full Hover overlay (slides up & fades in) */}
                    <div className="hover-overlay-details">
                      <div className="hover-content-box">
                        <span className="hover-tag">{item.category}</span>
                        <h4 className="hover-item-title">{item.title}</h4>
                        <div className="hover-price">{item.price}</div>
                        <div className="hover-location">{item.location}</div>
                        <span className="hover-link">
                          <span>View Details</span>
                          <ArrowRight size={12} />
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox / Lightweight Photo Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <div className="lightbox-overlay" onClick={() => setSelectedPhoto(null)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="lightbox-box"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="close-lightbox-btn"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo"
              >
                <X size={20} />
              </button>

              <div className="lightbox-content-grid">
                {/* Photo Block */}
                <div className="lightbox-img-box">
                  <Image
                    src={selectedPhoto.img}
                    alt={selectedPhoto.title}
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </div>

                {/* Details Sidebar */}
                <div className="lightbox-sidebar">
                  <div>
                    <span className="lightbox-tag-label">{selectedPhoto.category}</span>
                    <h3 className="lightbox-title">{selectedPhoto.title}</h3>
                    <div className="lightbox-location-row">{selectedPhoto.location}</div>
                    {selectedPhoto.isRealPhoto && (
                      <div className="lightbox-ugc-badge">
                        <InstagramIcon size={14} style={{ marginRight: "6px" }} />
                        <span>Verified Real Client Post</span>
                      </div>
                    )}
                  </div>

                  <div className="lightbox-action-footer">
                    <div>
                      <div className="lightbox-price-lbl">Starting Price</div>
                      <div className="lightbox-price-val">{selectedPhoto.price}</div>
                    </div>
                    <a
                      href="#book"
                      className="lightbox-book-btn"
                      onClick={() => {
                        setSelectedPhoto(null);
                        const formNotes = document.getElementById("notes");
                        if (formNotes) {
                          formNotes.value = `Hi! I saw the "${selectedPhoto.title}" setup in your gallery and would like to coordinate a similar styling.`;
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
        .gallery-header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          flex-wrap: wrap;
          gap: 34px;
          margin-bottom: 56px;
        }

        /* Filter Pills track styling */
        .filters-container {
          display: flex;
          justify-content: center;
        }

        .filters-track {
          display: flex;
          background: rgba(61, 31, 51, 0.45);
          padding: 6px;
          border-radius: 40px;
          border: 1px solid rgba(242, 200, 121, 0.08);
          gap: 6px;
          overflow-x: auto;
          scrollbar-width: none;
          max-width: 100%;
        }

        .filters-track::-webkit-scrollbar {
          display: none;
        }

        .filter-tab {
          background: transparent;
          border: none;
          color: var(--ivory-dim);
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

        /* Masonry Grid (4 columns desktop) */
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 10px;
          gap: 12px;
        }

        .gallery-item {
          border-radius: 6px;
          overflow: hidden;
          position: relative;
          cursor: pointer;
        }

        /* Span rules */
        .gallery-item.wide {
          grid-column: span 2;
        }

        .item-inner-frame {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        .gallery-img {
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .gallery-item:hover .gallery-img {
          transform: scale(1.05);
        }

        /* Uniform light color grade overlay */
        .color-grade-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(61, 31, 51, 0.05) 0%, rgba(199, 93, 77, 0.05) 100%);
          mix-blend-mode: color;
          pointer-events: none;
          z-index: 2;
        }

        /* UGC Instagram glyph Badge */
        .ig-glyph-badge {
          position: absolute;
          top: 12px;
          right: 12px;
          background: rgba(31, 15, 26, 0.65);
          width: 26px;
          height: 26px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(4px);
          z-index: 3;
          border: 1px solid rgba(242, 200, 121, 0.25);
        }

        /* Bottom Resting Overlay */
        .resting-overlay {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 35%;
          background: linear-gradient(180deg, rgba(31, 15, 26, 0) 0%, rgba(31, 15, 26, 0.8) 100%);
          display: flex;
          align-items: flex-end;
          padding: 16px;
          z-index: 3;
          transition: opacity 0.3s ease;
        }

        .gallery-item:hover .resting-overlay {
          opacity: 0;
        }

        .resting-tag {
          font-family: 'Space Mono', monospace;
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--gold);
          font-weight: 700;
          backdrop-filter: blur(4px);
          background: rgba(31, 15, 26, 0.45);
          padding: 3px 10px;
          border-radius: 30px;
          border: 1px solid rgba(242, 200, 121, 0.15);
        }

        /* Hover Overlay Details (slides up, fades in) */
        .hover-overlay-details {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(31, 15, 26, 0.3) 0%, rgba(31, 15, 26, 0.95) 100%);
          z-index: 4;
          padding: 24px;
          display: flex;
          align-items: flex-end;
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .gallery-item:hover .hover-overlay-details {
          opacity: 1;
        }

        .hover-content-box {
          transform: translateY(14px);
          opacity: 0;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease;
          width: 100%;
        }

        .gallery-item:hover .hover-content-box {
          transform: translateY(0);
          opacity: 1;
        }

        .hover-tag {
          font-family: 'Space Mono', monospace;
          font-size: 0.68rem;
          color: var(--gold);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 700;
          display: inline-block;
          margin-bottom: 6px;
        }

        .hover-item-title {
          font-family: 'Fraunces', serif;
          font-size: 1.2rem;
          color: var(--ivory);
          font-weight: 600;
          line-height: 1.25;
          margin-bottom: 6px;
        }

        .hover-price {
          font-family: 'Space Mono', monospace;
          font-size: 0.8rem;
          color: var(--ivory-dim);
          font-weight: 700;
          margin-bottom: 4px;
        }

        .hover-location {
          font-size: 0.75rem;
          color: rgba(233, 217, 205, 0.5);
          margin-bottom: 16px;
        }

        .hover-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: 'Space Mono', monospace;
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--gold);
          font-weight: 700;
        }

        /* Lightbox photo viewer styling */
        .lightbox-overlay {
          position: fixed;
          inset: 0;
          background: rgba(31, 15, 26, 0.9);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 250;
          padding: 24px;
        }

        .lightbox-box {
          background: #ffffff;
          border-radius: 12px;
          width: 100%;
          max-width: 900px;
          overflow: hidden;
          position: relative;
          border: 1px solid rgba(242, 200, 121, 0.15);
          box-shadow: 0 40px 80px rgba(0, 0, 0, 0.5);
        }

        .close-lightbox-btn {
          position: absolute;
          top: 16px;
          right: 16px;
          background: rgba(31, 15, 26, 0.1);
          border: none;
          color: var(--curtain-dark);
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: var(--transition-smooth);
        }

        .close-lightbox-btn:hover {
          background: var(--rose);
          color: var(--white);
        }

        .lightbox-content-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          height: 500px;
        }

        .lightbox-img-box {
          position: relative;
          background: #1f0f1a;
          height: 100%;
        }

        .lightbox-sidebar {
          padding: 40px;
          background: #ffffff;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
        }

        .lightbox-tag-label {
          font-family: 'Space Mono', monospace;
          font-size: 0.72rem;
          color: var(--rose);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          display: inline-block;
          margin-bottom: 8px;
        }

        .lightbox-title {
          font-family: 'Fraunces', serif;
          font-size: 1.8rem;
          color: var(--curtain-dark);
          line-height: 1.2;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .lightbox-location-row {
          font-size: 0.88rem;
          color: var(--text-muted);
          margin-bottom: 20px;
        }

        .lightbox-ugc-badge {
          display: inline-flex;
          align-items: center;
          background: rgba(37, 211, 102, 0.08);
          color: #1c522f;
          font-family: 'Space Mono', monospace;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 4px;
          border: 1px solid rgba(37, 211, 102, 0.15);
        }

        .lightbox-action-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid #f4eae1;
          padding-top: 24px;
        }

        .lightbox-price-lbl {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 2px;
        }

        .lightbox-price-val {
          font-family: 'Fraunces', serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--curtain-dark);
          line-height: 1;
        }

        .lightbox-book-btn {
          background: var(--gold);
          color: var(--curtain-dark);
          padding: 12px 24px;
          border-radius: 4px;
          font-weight: 700;
          font-size: 0.88rem;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 4px 14px rgba(242, 200, 121, 0.25);
          transition: var(--transition-smooth);
        }

        .lightbox-book-btn:hover {
          background: #f7d894;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(242, 200, 121, 0.35);
        }

        /* Responsive Grid & Filters */
        @media (max-width: 960px) {
          .gallery-grid {
            grid-template-columns: repeat(3, 1fr);
          }
          .gallery-item.wide {
            grid-column: span 1;
          }
          .lightbox-content-grid {
            grid-template-columns: 1fr;
            height: auto;
            max-height: 85vh;
            overflow-y: auto;
          }
          .lightbox-img-box {
            aspect-ratio: 4/3;
            height: auto;
          }
          .lightbox-sidebar {
            padding: 24px;
          }
        }

        @media (max-width: 768px) {
          .gallery-header-row {
            flex-direction: column;
            align-items: flex-start;
          }

          .filters-container {
            width: 100%;
            overflow-x: auto;
            padding-bottom: 4px;
            scrollbar-width: none;
          }

          .filters-track {
            background: none;
            border: none;
            padding: 0;
            gap: 8px;
          }

          .filter-tab {
            background: rgba(247, 237, 228, 0.05);
            border: 1px solid rgba(247, 237, 228, 0.1);
            padding: 8px 18px;
            border-radius: 20px;
          }

          .filter-tab.active {
            background: var(--gold);
            border-color: var(--gold);
          }

          .active-pill-bg {
            display: none;
          }
        }

        @media (max-width: 640px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 8px;
          }
          /* Gutter density increase on mobile */
          .gallery-item.wide {
            grid-column: span 1;
          }
          .hover-overlay-details {
            display: none; /* No hover details on mobile, tapping opens lightbox directly */
          }
          .resting-overlay {
            padding: 10px;
          }
          .resting-tag {
            font-size: 0.6rem;
            padding: 2px 8px;
          }
        }
      `}</style>
    </section>
  );
}
