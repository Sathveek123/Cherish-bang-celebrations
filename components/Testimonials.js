"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Star, Heart, MessageCircle, CheckCircle } from "lucide-react";

// Inline Instagram Icon for absolute reliability
const InstagramIcon = ({ size = 16, ...props }) => (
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

// Count up helper component
function CountUpNumber({ target, duration = 1500 }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const end = parseInt(target);
    if (start === end) return;

    let startTime = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const current = Math.floor(progress * (end - start) + start);
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, target, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function Testimonials() {
  const quoteContainerRef = useRef(null);
  const isQuoteInView = useInView(quoteContainerRef, { once: true, margin: "-100px" });

  const igContainerRef = useRef(null);
  const isIgInView = useInView(igContainerRef, { once: true, margin: "-100px" });

  const reviews = [
    {
      quote: "We booked the theatre screening for my daughter's 8th birthday and honestly forgot we had to do anything — the room was already decorated, lights set up, everything, before we even walked in.",
      author: "Ananya R.",
      type: "Birthday Booking",
      rating: 5,
    },
    {
      quote: "He proposed and I said yes before I even noticed the rose petals were shaped like a heart. The whole evening felt like something out of a film.",
      author: "Priya & Karthik",
      type: "Proposal Setup",
      rating: 5,
    },
    {
      quote: "I was honestly skeptical about the ₹199 package being worth it. It actually looked better than decor I've paid 5x more for elsewhere.",
      author: "Meghana S.",
      type: "Starter Package",
      rating: 5,
    },
  ];

  const igPosts = [
    { id: 1, img: "/images/private_theatre.png", likes: 48, comments: 6 },
    { id: 2, img: "/images/birthday_decor.png", likes: 92, comments: 14 },
    { id: 3, img: "/images/proposal_setup.png", likes: 74, comments: 9 },
    { id: 4, img: "/images/baby_shower.png", likes: 61, comments: 7 },
  ];

  // Framer Motion staggered variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const quoteVariants = {
    hidden: { opacity: 0, scale: 0.6 },
    show: {
      opacity: 0.12,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="testimonials" style={{ padding: "0", background: "var(--ivory)" }}>
      {/* BLOCK A: Quote Testimonials (Light / Ivory Theme) */}
      <div className="testimonials-quotes-block" style={{ padding: "120px 0" }}>
        <div className="wrap">
          {/* Header */}
          <div className="section-head text-center" style={{ maxWidth: "600px", margin: "0 auto 60px", textAlign: "center" }}>
            <span className="eyebrow">What Our Clients Say</span>
            <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: "var(--curtain-dark)", marginTop: "10px" }}>
              Don't just take our word for it
            </h2>
            <p style={{ marginTop: "14px", fontSize: "1.05rem" }}>
              A few moments our clients were kind enough to share with us.
            </p>
          </div>

          {/* Staggered cards */}
          <motion.div
            ref={quoteContainerRef}
            variants={staggerContainer}
            initial="hidden"
            animate={isQuoteInView ? "show" : "hidden"}
            className="quotes-grid"
          >
            {reviews.map((rev, i) => (
              <motion.div
                key={i}
                variants={cardVariants}
                className="testi-card-wrapper"
              >
                <div className="testi-card">
                  {/* Decorative low-opacity Quote watermark */}
                  <motion.span variants={quoteVariants} className="quote-watermark">
                    “
                  </motion.span>

                  {/* Text */}
                  <p className="testi-text">
                    {rev.quote}
                  </p>

                  <div className="testi-meta-row">
                    <div>
                      {/* Name in Small Caps */}
                      <span className="testi-name">{rev.author}</span>
                      <span className="testi-tag-divider"> · </span>
                      <span className="testi-occasion">{rev.type}</span>
                    </div>

                    {/* Small Rating & Verified tag */}
                    <div className="stars-verified-row">
                      <div className="stars-row">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} size={13} fill="var(--gold)" color="var(--gold)" />
                        ))}
                      </div>
                      <div className="verified-pill">
                        <CheckCircle size={10} style={{ color: "var(--rose)", marginRight: "4px" }} />
                        <span>Verified</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* BLOCK B: Instagram Proof Strip (Dark / Crimson Theme) */}
      <div className="instagram-strip-block" style={{ padding: "100px 0", background: "var(--curtain-dark)", borderTop: "1px solid rgba(242, 200, 121, 0.1)" }}>
        <div className="wrap" ref={igContainerRef}>
          <div className="ig-header-grid">
            {/* Followers Counter Info */}
            <div className="ig-info-column">
              <span className="eyebrow" style={{ color: "var(--gold)" }}>Follow The Celebrations</span>
              <div className="followers-box">
                <span className="followers-num">
                  <CountUpNumber target="297" />+
                </span>
                <span className="followers-lbl">Instagram Followers</span>
              </div>
              <h3 className="ig-headline">
                @cherish_bang_celebrations
              </h3>
              <p className="ig-subhead">
                Every setup, every surprise, posted as it happens. Follow along to see live styling clips.
              </p>
            </div>

            {/* Follow CTA Button */}
            <div className="ig-cta-column">
              <a
                href="https://www.instagram.com/cherish_bang_celebrations"
                target="_blank"
                rel="noopener noreferrer"
                className="ig-btn-link"
              >
                <InstagramIcon size={18} style={{ marginRight: "8px" }} />
                <span>Follow on Instagram →</span>
              </a>
            </div>
          </div>

          {/* Instagram Post Preview Tiles Row */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isIgInView ? "show" : "hidden"}
            className="ig-post-grid"
          >
            {igPosts.map((post) => (
              <motion.a
                key={post.id}
                variants={cardVariants}
                href="https://www.instagram.com/cherish_bang_celebrations"
                target="_blank"
                rel="noopener noreferrer"
                className="ig-post-tile"
              >
                <div className="ig-tile-inner">
                  <Image
                    src={post.img}
                    alt="Cherish Bang celebration preview post"
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    style={{ objectFit: "cover" }}
                    className="ig-post-img"
                  />

                  {/* Cohesive styling grade overlay */}
                  <div className="ig-grade-overlay" />

                  {/* native-looking hover metrics */}
                  <div className="ig-tile-hover-overlay">
                    <div className="ig-metrics">
                      <span>
                        <Heart size={16} fill="var(--white)" style={{ marginRight: "4px" }} /> {post.likes}
                      </span>
                      <span>
                        <MessageCircle size={16} fill="var(--white)" style={{ marginRight: "4px" }} /> {post.comments}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        /* Block A Testimonial quotes grid */
        .quotes-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }

        .testi-card-wrapper {
          height: 100%;
        }

        .testi-card {
          background: #ffffff;
          border: 1px solid #ecdfd5;
          border-radius: 8px;
          padding: 38px 34px;
          box-shadow: var(--shadow-premium);
          position: relative;
          display: flex;
          flex-direction: column;
          height: 100%;
          overflow: hidden;
        }

        /* Quote watermark */
        .quote-watermark {
          position: absolute;
          top: 10px;
          left: 20px;
          font-family: 'Fraunces', serif;
          font-size: 5rem;
          color: var(--gold);
          opacity: 0.12;
          pointer-events: none;
          line-height: 1;
        }

        .testi-text {
          font-family: 'Fraunces', serif;
          font-style: italic;
          font-size: 1.05rem;
          color: var(--curtain-dark);
          line-height: 1.6;
          margin-bottom: 28px;
          position: relative;
          z-index: 2;
        }

        .testi-meta-row {
          margin-top: auto;
          border-top: 1px solid #f7ede4;
          padding-top: 18px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          position: relative;
          z-index: 2;
        }

        .testi-name {
          font-family: 'Space Mono', monospace;
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--rose);
          letter-spacing: 0.05em;
        }

        .testi-occasion {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .stars-verified-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .stars-row {
          display: flex;
          gap: 3px;
        }

        .verified-pill {
          display: inline-flex;
          align-items: center;
          background: rgba(199, 93, 77, 0.05);
          color: var(--rose);
          font-size: 0.65rem;
          font-family: 'Space Mono', monospace;
          font-weight: 700;
          text-transform: uppercase;
          padding: 3px 8px;
          border-radius: 4px;
          border: 1px solid rgba(199, 93, 77, 0.12);
        }

        /* Block B Instagram proof strip grid */
        .ig-header-grid {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 44px;
          flex-wrap: wrap;
          gap: 30px;
        }

        .ig-info-column {
          max-width: 600px;
        }

        .followers-box {
          display: flex;
          align-items: baseline;
          gap: 10px;
          margin-bottom: 8px;
        }

        .followers-num {
          font-family: 'Fraunces', serif;
          font-size: 2.2rem;
          font-weight: 700;
          color: var(--gold);
          line-height: 1;
        }

        .followers-lbl {
          font-size: 0.85rem;
          color: var(--ivory-dim);
          font-family: 'Space Mono', monospace;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .ig-headline {
          font-size: 1.15rem;
          color: var(--ivory);
          font-family: 'Space Mono', monospace;
          margin-bottom: 8px;
        }

        .ig-subhead {
          font-size: 0.95rem;
          color: var(--ivory-dim);
          line-height: 1.6;
        }

        .ig-cta-column {
          flex-shrink: 0;
        }

        .ig-btn-link {
          display: inline-flex;
          align-items: center;
          background: transparent;
          border: 1px solid rgba(247, 237, 228, 0.25);
          color: var(--gold);
          padding: 12px 28px;
          border-radius: 4px;
          font-weight: 700;
          font-size: 0.88rem;
          transition: var(--transition-smooth);
        }

        .ig-btn-link:hover {
          background: var(--gold);
          border-color: var(--gold);
          color: var(--curtain-dark);
          transform: translateY(-2px);
          box-shadow: 0 4px 14px rgba(242, 200, 121, 0.25);
        }

        /* IG grid */
        .ig-post-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .ig-post-tile {
          display: block;
          width: 100%;
        }

        .ig-tile-inner {
          position: relative;
          aspect-ratio: 1/1;
          width: 100%;
          border-radius: 6px;
          overflow: hidden;
          background: rgba(61, 31, 51, 0.35);
          border: 1px solid rgba(242, 200, 121, 0.1);
        }

        .ig-post-img {
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ig-post-tile:hover .ig-post-img {
          transform: scale(1.05);
        }

        /* Instagram light grade */
        .ig-grade-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(61, 31, 51, 0.1) 0%, rgba(199, 93, 77, 0.05) 100%);
          pointer-events: none;
          z-index: 2;
        }

        .ig-tile-hover-overlay {
          position: absolute;
          inset: 0;
          background: rgba(31, 15, 26, 0.72);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          z-index: 3;
          transition: opacity 0.3s ease;
        }

        .ig-post-tile:hover .ig-tile-hover-overlay {
          opacity: 1;
        }

        .ig-metrics {
          color: var(--white);
          display: flex;
          gap: 20px;
          font-weight: 700;
          font-size: 0.9rem;
        }

        .ig-metrics span {
          display: flex;
          align-items: center;
        }

        /* Mobile Snap Scroll Testimonials & Grid posts */
        @media (max-width: 880px) {
          .quotes-grid {
            display: flex !important;
            flex-direction: row !important;
            overflow-x: auto !important;
            scroll-snap-type: x mandatory !important;
            gap: 16px !important;
            padding: 10px 4px 30px !important;
            scrollbar-width: none;
            -webkit-overflow-scrolling: touch;
          }

          .quotes-grid::-webkit-scrollbar {
            display: none;
          }

          .testi-card-wrapper {
            min-width: 86vw !important;
            max-width: 86vw !important;
            scroll-snap-align: center !important;
          }

          .ig-header-grid {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }

          .ig-btn-link {
            width: 100%;
            justify-content: center;
          }

          .ig-post-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }
        }
      `}</style>
    </section>
  );
}
