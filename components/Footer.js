"use client";

import React from "react";
import { Phone, MessageSquare } from "lucide-react";

const InstagramIcon = ({ size = 24, ...props }) => (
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

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--curtain-dark)",
        color: "var(--ivory-dim)",
        padding: "60px 0 30px",
        borderTop: "1px solid rgba(242, 200, 121, 0.1)",
      }}
    >
      <div className="wrap">
        <div className="footer-top">
          {/* Brand Info */}
          <div className="footer-brand">
            <a
              href="#"
              style={{
                color: "var(--white)",
                fontSize: "1.4rem",
                fontWeight: "700",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "16px",
              }}
            >
              <span style={{ color: "var(--gold)", fontSize: "1.5rem" }}>✦</span>
              <span style={{ fontFamily: "Fraunces, serif" }}>Cherish Bang</span>
            </a>
            <p style={{ color: "var(--ivory-dim)", fontSize: "0.88rem", lineHeight: "1.6", maxWidth: "280px" }}>
              Creating budget-friendly private screenings and elegant themed celebrations in Hesaraghatta, Bangalore.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h4 className="footer-title">Navigation</h4>
            <ul className="footer-list">
              <li><a href="#services">Services</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#pricing">Pricing Packages</a></li>
              <li><a href="#process">How It Works</a></li>
              <li><a href="#faqs">FAQs</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-contact">
            <h4 className="footer-title">Contact</h4>
            <ul className="footer-list" style={{ gap: "10px" }}>
              <li style={{ display: "flex", gap: "8px", fontSize: "0.88rem" }}>
                <span>📍</span>
                <span>Hurulichikanahalli, Hesaraghatta Main Road, Bangalore 560090</span>
              </li>
              <li style={{ display: "flex", gap: "8px", fontSize: "0.88rem" }}>
                <span>📞</span>
                <a href="tel:+919901708569">+91 99017 08569</a>
              </li>
              <li style={{ display: "flex", gap: "8px", fontSize: "0.88rem" }}>
                <span>✉️</span>
                <a href="mailto:bookings@cherishbangcelebrations.com">bookings@cherishbangcelebrations.com</a>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="footer-socials">
            <h4 className="footer-title">Social Link</h4>
            <p style={{ fontSize: "0.85rem", marginBottom: "14px", color: "var(--ivory-dim)" }}>
              Follow us on Instagram for daily setups and reviews.
            </p>
            <div className="social-row">
              <a
                href="https://www.instagram.com/cherish_bang_celebrations"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="Instagram"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href="https://wa.me/919901708569"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="WhatsApp"
              >
                <MessageSquare size={16} />
              </a>
              <a href="tel:+919901708569" className="social-btn" aria-label="Phone Call">
                <Phone size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Cherish Bang Celebrations. All rights reserved.</span>
          <span>Designed with ✦ in Bangalore</span>
        </div>
      </div>

      <style jsx>{`
        .footer-top {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr 1fr 1fr;
          gap: 40px;
          padding-bottom: 50px;
          border-bottom: 1px solid rgba(247, 237, 228, 0.08);
        }

        .footer-title {
          font-family: 'Space Mono', monospace;
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--gold);
          margin-bottom: 20px;
          font-weight: 700;
        }

        .footer-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-list a {
          color: var(--ivory-dim);
          font-size: 0.88rem;
          transition: var(--transition-smooth);
        }

        .footer-list a:hover {
          color: var(--gold);
          padding-left: 3px;
        }

        /* Social row */
        .social-row {
          display: flex;
          gap: 12px;
        }

        .social-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(247, 237, 228, 0.05);
          color: var(--ivory);
          border: 1px solid rgba(247, 237, 228, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-smooth);
        }

        .social-btn:hover {
          background: var(--gold);
          color: var(--curtain-dark);
          border-color: var(--gold);
          transform: translateY(-2px);
          box-shadow: 0 4px 10px rgba(242, 200, 121, 0.25);
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          padding-top: 30px;
          font-size: 0.78rem;
          color: rgba(233, 217, 205, 0.4);
          flex-wrap: wrap;
          gap: 14px;
        }

        @media (max-width: 880px) {
          .footer-top {
            grid-template-columns: 1fr 1fr;
            gap: 40px;
          }
        }

        @media (max-width: 560px) {
          .footer-top {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  );
}
