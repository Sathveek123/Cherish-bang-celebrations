"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Pricing", href: "#pricing" },
    { label: "How It Works", href: "#process" },
    { label: "FAQs", href: "#faqs" },
  ];

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: scrolled ? "12px 40px" : "20px 40px",
          background: scrolled ? "rgba(31, 15, 26, 0.92)" : "rgba(31, 15, 26, 0)",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          boxShadow: scrolled ? "0 4px 30px rgba(0, 0, 0, 0.15)" : "none",
          borderBottom: scrolled ? "1px solid rgba(242, 200, 121, 0.1)" : "none",
          transition: "var(--transition-smooth)",
        }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{
            color: "var(--white)",
            fontSize: "1.25rem",
            fontWeight: "700",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span style={{ color: "var(--gold)", fontSize: "1.4rem" }}>✦</span>
          <span style={{ fontFamily: "var(--font-fraunces), serif" }}>
            Cherish Bang
          </span>
        </a>

        {/* Desktop Links */}
        <div
          style={{
            display: "none",
            alignItems: "center",
            gap: "32px",
          }}
          className="desktop-menu"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{
                color: "var(--ivory-dim)",
                fontSize: "0.9rem",
                fontWeight: "500",
                letterSpacing: "0.03em",
              }}
              onMouseEnter={(e) => (e.target.style.color = "var(--gold)")}
              onMouseLeave={(e) => (e.target.style.color = "var(--ivory-dim)")}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#book"
            style={{
              background: "var(--gold)",
              color: "var(--curtain-dark)",
              padding: "10px 22px",
              borderRadius: "4px",
              fontWeight: "700",
              fontSize: "0.85rem",
              letterSpacing: "0.02em",
              boxShadow: "0 4px 14px rgba(242, 200, 121, 0.2)",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.background = "#f7d894";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.background = "var(--gold)";
            }}
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            background: "none",
            border: "none",
            color: "var(--ivory)",
            cursor: "pointer",
            display: "block",
            padding: "4px",
          }}
          className="mobile-toggle"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "280px",
          background: "var(--curtain-dark)",
          boxShadow: "-10px 0 30px rgba(0, 0, 0, 0.4)",
          zIndex: 99,
          padding: "100px 40px 40px",
          display: "flex",
          flexDirection: "column",
          gap: "28px",
          transform: mobileMenuOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          borderLeft: "1px solid rgba(242, 200, 121, 0.15)",
        }}
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={() => setMobileMenuOpen(false)}
            style={{
              color: "var(--ivory)",
              fontSize: "1.1rem",
              fontWeight: "500",
            }}
            onMouseEnter={(e) => (e.target.style.color = "var(--gold)")}
            onMouseLeave={(e) => (e.target.style.color = "var(--ivory)")}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#book"
          onClick={() => setMobileMenuOpen(false)}
          style={{
            background: "var(--gold)",
            color: "var(--curtain-dark)",
            padding: "12px 20px",
            borderRadius: "4px",
            fontWeight: "700",
            textAlign: "center",
            fontSize: "0.95rem",
            marginTop: "12px",
          }}
        >
          Book Now
        </a>
      </div>

      <style jsx global>{`
        @media (min-width: 880px) {
          .desktop-menu {
            display: flex !important;
          }
          .mobile-toggle {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
