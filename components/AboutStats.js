"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { Layout, Zap, DollarSign, ArrowRight } from "lucide-react";

// Count up helper component
function CountUpNumber({ target, suffix = "", prefix = "", decimals = 0, duration = 1500 }) {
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
    const end = parseFloat(target);
    if (start === end) return;

    let startTime = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const current = progress * (end - start) + start;
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, target, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function AboutStats() {
  const diffs = [
    {
      title: "Personal styling, not templates",
      desc: "every setup is custom-themed to you, never copy-pasted.",
      icon: <Layout size={18} style={{ color: "var(--rose)" }} />,
    },
    {
      title: "Same-day & same-week booking",
      desc: "no 3-week lead times, we move fast.",
      icon: <Zap size={18} style={{ color: "var(--gold)" }} />,
    },
    {
      title: "Affordable luxury",
      desc: "premium styling starting at ₹199, not ₹19,999.",
      icon: <DollarSign size={18} style={{ color: "var(--rose)" }} />,
    },
  ];

  return (
    <section
      id="about"
      style={{
        padding: "120px 0",
        background: "var(--ivory)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Editorial Quote Watermark */}
      <div className="watermark">✦</div>

      <div className="wrap">
        <div className="grid-layout">
          {/* Left Column: Narrative Copy */}
          <div className="narrative">
            <span className="eyebrow">Our Story</span>
            <h2 className="about-title">
              We didn't start this to sell balloons.<br />
              We started it to make moments <em>unforgettable</em>.
            </h2>
            <p className="narrative-p">
              Cherish Bang Celebrations began right here in Hesaraghatta with one simple frustration — every "event decorator" nearby either charged a fortune or showed up with the same five balloon designs. We wanted something different: styling that actually feels personal, at a price that doesn't punish you for wanting a beautiful moment. Today, every theatre screening, proposal, and birthday we set up is designed around YOU — your colors, your story, your budget. No two setups ever look the same. That's not a tagline. <a href="https://www.instagram.com/cherish_bang_celebrations" target="_blank" rel="noopener noreferrer" className="ig-link">Open our Instagram and check</a>.
            </p>

            {/* Inclusions List */}
            <ul className="diff-list">
              {diffs.map((item, idx) => (
                <li key={idx} className="diff-item">
                  <div className="diff-icon">{item.icon}</div>
                  <div>
                    <strong>{item.title}</strong> — {item.desc}
                  </div>
                </li>
              ))}
            </ul>

            {/* See How We Work text-link */}
            <a href="#process" className="cta-link">
              <span>See how we work</span>
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Right Column: Visual Card with Overlapping Badge */}
          <div className="visual-column">
            <div className="visual-card">
              <div className="img-container">
                <Image
                  src="/images/private_theatre.png"
                  alt="Founder styled private theatre setup"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  style={{ objectFit: "cover" }}
                  className="about-img"
                />
              </div>

              {/* Floating Stat Badge */}
              <div className="floating-badge">
                <span className="badge-num">78+</span>
                <span className="badge-label">Events Styled</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full Width By The Numbers Stat Row */}
        <div className="stats-row">
          <div className="stat-box">
            <span className="stat-num">
              <CountUpNumber target={78} suffix="+" />
            </span>
            <span className="stat-label">Events Styled</span>
          </div>
          <div className="stat-box">
            <span className="stat-num">
              <CountUpNumber target={24} prefix="< " suffix=" hrs" />
            </span>
            <span className="stat-label">Average Setup Turnaround</span>
          </div>
          <div className="stat-box">
            <span className="stat-num">
              <CountUpNumber target={199} prefix="₹" />
            </span>
            <span className="stat-label">Starting Price</span>
          </div>
          <div className="stat-box">
            <span className="stat-num">
              <CountUpNumber target={5.0} suffix=" ★" decimals={1} />
            </span>
            <span className="stat-label">Instagram Rating / Client Love</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .watermark {
          position: absolute;
          top: -20px;
          right: 5%;
          font-size: 16rem;
          font-family: 'Fraunces', serif;
          color: rgba(61, 31, 51, 0.03);
          font-weight: 700;
          pointer-events: none;
          user-select: none;
        }

        .grid-layout {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 60px;
          align-items: center;
          margin-bottom: 70px;
        }

        .about-title {
          font-size: clamp(2rem, 3.2vw, 2.7rem);
          color: var(--curtain-dark);
          line-height: 1.15;
          margin-bottom: 24px;
        }

        .about-title em {
          font-family: 'Fraunces', serif;
          font-style: italic;
          color: var(--rose);
          font-weight: 400;
        }

        .narrative-p {
          font-size: 1.05rem;
          color: var(--text-muted);
          line-height: 1.7;
          margin-bottom: 30px;
        }

        .ig-link {
          color: var(--rose);
          font-weight: 600;
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .ig-link:hover {
          color: var(--gold);
        }

        /* Diffs list */
        .diff-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 34px;
        }

        .diff-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: 0.95rem;
          color: var(--text-dark);
          line-height: 1.5;
        }

        .diff-icon {
          width: 32px;
          height: 32px;
          background: rgba(61, 31, 51, 0.05);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .diff-item strong {
          color: var(--curtain-dark);
          font-weight: 600;
        }

        /* CTA Link */
        .cta-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'Space Mono', monospace;
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--wine);
          border-bottom: 1px solid var(--wine);
          padding-bottom: 4px;
          transition: var(--transition-smooth);
        }

        .cta-link:hover {
          color: var(--rose);
          border-color: var(--rose);
          transform: translateX(4px);
        }

        /* Visual Column Card styling */
        .visual-column {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .visual-card {
          position: relative;
          width: 100%;
          max-width: 380px;
          aspect-ratio: 4/5;
          border-radius: 12px;
          border: 1px solid rgba(61, 31, 51, 0.1);
          padding: 10px;
          background: #ffffff;
          box-shadow: 0 20px 40px rgba(61, 31, 51, 0.08);
          transition: var(--transition-smooth);
        }

        .visual-card:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 30px 60px rgba(61, 31, 51, 0.15);
        }

        .img-container {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 8px;
          overflow: hidden;
        }

        .about-img {
          transition: transform 0.6s ease;
        }

        .visual-card:hover .about-img {
          transform: scale(1.04);
        }

        /* Floating Stat Badge */
        .floating-badge {
          position: absolute;
          bottom: 24px;
          left: -20px;
          background: var(--curtain-dark);
          color: var(--white);
          padding: 14px 22px;
          border-radius: 8px;
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.25);
          border: 1px solid rgba(242, 200, 121, 0.15);
          display: flex;
          flex-direction: column;
          gap: 2px;
          z-index: 5;
        }

        .badge-num {
          font-family: 'Fraunces', serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--gold);
          line-height: 1;
        }

        .badge-label {
          font-size: 0.7rem;
          font-family: 'Space Mono', monospace;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--ivory-dim);
        }

        /* Stats Row */
        .stats-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          background: #ffffff;
          border: 1px solid #ecdfd5;
          border-radius: 8px;
          padding: 40px 10px;
          box-shadow: var(--shadow-premium);
          margin-top: 40px;
        }

        .stat-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 0 15px;
          position: relative;
        }

        .stat-box:not(:last-child)::after {
          content: "";
          position: absolute;
          right: 0;
          top: 15%;
          bottom: 15%;
          width: 1px;
          background: #e9d9cd;
        }

        .stat-num {
          font-family: 'Fraunces', serif;
          font-size: 2.2rem;
          font-weight: 700;
          color: var(--curtain-dark);
          line-height: 1;
          margin-bottom: 8px;
        }

        .stat-label {
          font-family: 'Space Mono', monospace;
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--rose);
          font-weight: 700;
        }

        @media (max-width: 880px) {
          .grid-layout {
            grid-template-columns: 1fr;
            gap: 50px;
          }
          .visual-column {
            order: -1; /* Image first on mobile */
          }
          .visual-card {
            max-width: 320px;
          }
          .floating-badge {
            left: 50%;
            transform: translateX(-50%);
            bottom: -20px;
            text-align: center;
            width: 80%;
          }
          .stats-row {
            grid-template-columns: repeat(2, 1fr);
            gap: 30px;
            padding: 30px;
          }
          .stat-box:not(:last-child)::after {
            display: none;
          }
          /* Create cross border for 2x2 on mobile */
          .stat-box {
            border: none;
          }
        }
      `}</style>
    </section>
  );
}
