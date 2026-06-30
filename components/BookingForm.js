"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageSquare, MapPin, Check, Sparkles, Send } from "lucide-react";

// Inline Instagram Icon for absolute reliability
const InstagramIcon = ({ size = 18, ...props }) => (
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

export default function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [occasion, setOccasion] = useState("Private Theatre Screening");
  const [tier, setTier] = useState("Premium");
  const [notes, setNotes] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    const formattedMessage = `Hi Cherish Bang Celebrations! ✨ I would like to book a celebration setup. Details:\n\n👤 Name: ${name}\n📞 WhatsApp: ${phone}\n📅 Date: ${date || "Not selected"}\n🎉 Occasion: ${occasion}\n💎 Tier: ${tier}\n✏️ Special Notes: ${notes || "None"}`;

    const whatsappUrl = `https://wa.me/919901708569?text=${encodeURIComponent(formattedMessage)}`;

    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
      setIsSubmitted(false);
      // Reset Form
      setName("");
      setPhone("");
      setDate("");
      setNotes("");
    }, 2000);
  };

  return (
    <section
      id="book"
      style={{
        padding: "120px 0",
        background: "var(--curtain-dark)",
        color: "var(--ivory)",
        position: "relative",
      }}
    >
      <div className="wrap">
        {/* Section Header */}
        <div className="section-head text-center" style={{ maxWidth: "600px", margin: "0 auto 60px", textAlign: "center" }}>
          <span className="eyebrow" style={{ color: "var(--gold)" }}>Let's Plan Your Celebration</span>
          <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: "var(--ivory)", marginTop: "10px" }}>
            Tell us what you're celebrating
          </h2>
          <p style={{ color: "var(--ivory-dim)", marginTop: "14px", fontSize: "1.05rem" }}>
            Fill the form below or reach out directly — whichever's easier for you.
          </p>
        </div>

        <div className="grid-booking">
          {/* Left Column: Form Card (Visually Lifted White Card) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="form-card-wrapper"
          >
            <div className="form-card">
              <form onSubmit={handleSubmit} className="booking-form-element">
                <div className="field-group">
                  <label htmlFor="name" className="label-style">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="e.g. Ananya R."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input-style"
                    required
                  />
                </div>

                <div className="row-2">
                  <div className="field-group">
                    <label htmlFor="phone" className="label-style">Phone / WhatsApp</label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="e.g. +91 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="input-style"
                      required
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="date" className="label-style">Preferred Date</label>
                    <input
                      id="date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="input-style"
                    />
                  </div>
                </div>

                <div className="row-2">
                  <div className="field-group">
                    <label htmlFor="package" className="label-style">Occasion</label>
                    <select
                      id="package"
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="select-style"
                    >
                      <option value="Private Theatre Screening">Private Theatre Screening</option>
                      <option value="Birthday Decor">Birthday Decor</option>
                      <option value="Proposal Setup">Proposal Setup</option>
                      <option value="Baby Shower Decor">Baby Shower Decor</option>
                      <option value="Candlelight Dinner">Candlelight Dinner</option>
                      <option value="Outdoor Celebrations">Outdoor Celebrations</option>
                      <option value="Gift Hampers &amp; Surprises">Gift Hampers &amp; Surprises</option>
                      <option value="Kids' Theme Parties">Kids' Theme Parties</option>
                    </select>
                  </div>

                  <div className="field-group">
                    <label htmlFor="tier" className="label-style">Package Tier</label>
                    <select
                      id="tier"
                      value={tier}
                      onChange={(e) => setTier(e.target.value)}
                      className="select-style"
                    >
                      <option value="Starter">Starter Surprise (₹199)</option>
                      <option value="Premium">Premium Celebration (₹2,999)</option>
                      <option value="Luxe">Luxe Experience (₹4,999)</option>
                      <option value="Not Sure Yet">Not Sure Yet / Custom</option>
                    </select>
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="notes" className="label-style">Tell Us More (Guest count, theme ideas...)</label>
                  <textarea
                    id="notes"
                    rows="3"
                    placeholder="Guest count, theme preferences, name letters, or custom requests..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="textarea-style"
                  />
                </div>

                {/* Animated Submit button with cross-fade success state */}
                <button
                  type="submit"
                  disabled={isSubmitted}
                  className={`btn-submit ${isSubmitted ? "success" : ""}`}
                >
                  <AnimatePresence mode="wait">
                    {!isSubmitted ? (
                      <motion.span
                        key="submit-label"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
                      >
                        <span>Send Enquiry</span>
                        <Send size={15} />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="success-label"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
                      >
                        <Check size={16} strokeWidth={3} />
                        <span>Sent! Opening WhatsApp... ✓</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>

                {/* Footnote microcopy */}
                <p className="form-footnote">
                  We typically respond within 15 minutes during the day. No spam, no sales calls — just a quick confirmation chat.
                </p>
              </form>
            </div>
          </motion.div>

          {/* Right Column: Contact info panel & Maps iframe */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="contact-panel"
          >
            <h3 className="contact-title">Prefer to talk directly?</h3>
            <p className="contact-subtitle">
              Most of our bookings happen over a quick WhatsApp chat — feel free to skip the form entirely.
            </p>

            {/* List with circular icon badges */}
            <ul className="contact-list">
              <li className="contact-row-item">
                <a href="tel:+919901708569" className="contact-link-row">
                  <div className="icon-badge">
                    <Phone size={16} />
                  </div>
                  <div>
                    <span className="contact-label">Call now</span>
                    <div className="contact-value">+91 99017 08569</div>
                  </div>
                </a>
              </li>
              <li className="contact-row-item">
                <a
                  href="https://wa.me/919901708569?text=Hi!%2520I'm%2520interested%2520in%2520booking%2520a%2520celebration%2520setup!%2520✨"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-row"
                >
                  <div className="icon-badge" style={{ background: "#25D366" }}>
                    <MessageSquare size={16} style={{ color: "var(--white)" }} />
                  </div>
                  <div>
                    <span className="contact-label">Chat on WhatsApp</span>
                    <div className="contact-value">Message Directly</div>
                  </div>
                </a>
              </li>
              <li className="contact-row-item">
                <a
                  href="https://www.instagram.com/cherish_bang_celebrations"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-row"
                >
                  <div className="icon-badge" style={{ background: "linear-gradient(135deg, var(--rose) 0%, var(--gold) 100%)" }}>
                    <InstagramIcon size={16} style={{ color: "var(--white)" }} />
                  </div>
                  <div>
                    <span className="contact-label">Follow Us</span>
                    <div className="contact-value">@cherish_bang_celebrations</div>
                  </div>
                </a>
              </li>
              <li className="contact-row-item">
                <a
                  href="https://maps.app.goo.gl/NZFXCEdPkhQXKZdE7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-row"
                >
                  <div className="icon-badge">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <span className="contact-label">Our Venue Address</span>
                    <div className="contact-value" style={{ fontSize: "0.85rem", fontWeight: "normal", color: "var(--ivory-dim)" }}>
                      SSS Layout, Hurulichikanahalli, Hesaraghatta Road, Bangalore
                    </div>
                  </div>
                </a>
              </li>
            </ul>

            {/* Google Map with custom desaturated dark CSS filter */}
            <div className="map-frame-wrapper">
              <iframe
                title="Google Maps Location Address"
                src="https://maps.google.com/maps?q=Cherish%20Bang%20Celebrations%20Hurulichikanahalli%20Hesaraghatta%20Main%20Road%20Bangalore&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="desaturated-dark-map"
              />
              {/* corner label pinned */}
              <div className="map-corner-label">
                <Sparkles size={12} style={{ color: "var(--gold)", marginRight: "6px" }} />
                <span>Hesaraghatta Hub</span>
              </div>
            </div>

            {/* Small quiet final trust line */}
            <div className="quiet-trust-line">
              297+ CELEBRATIONS PLANNED · YOURS COULD BE NEXT.
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .grid-booking {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 60px;
          align-items: start;
        }

        /* Form Card (Lifted White Card) */
        .form-card {
          background: #ffffff;
          border-radius: 10px;
          padding: 44px;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4);
          color: var(--curtain-dark);
          border: 1px solid rgba(242, 200, 121, 0.1);
        }

        .booking-form-element {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .field-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .label-style {
          font-family: 'Space Mono', monospace;
          font-size: 0.72rem;
          text-transform: uppercase;
          color: var(--wine);
          font-weight: 700;
          letter-spacing: 0.05em;
        }

        .input-style, .select-style, .textarea-style {
          width: 100%;
          padding: 12px 16px;
          border: 1px solid #ddc9bc;
          background: var(--ivory);
          border-radius: 4px;
          font-family: 'Work Sans', sans-serif;
          font-size: 0.92rem;
          color: var(--curtain-dark);
          transition: var(--transition-smooth);
        }

        .input-style:focus, .select-style:focus, .textarea-style:focus {
          outline: none;
          border-color: var(--rose);
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(199, 93, 77, 0.1);
        }

        .row-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        /* Submit button successes */
        .btn-submit {
          background: var(--gold);
          color: var(--curtain-dark);
          border: none;
          padding: 16px;
          border-radius: 4px;
          font-weight: 700;
          font-size: 0.95rem;
          letter-spacing: 0.02em;
          cursor: pointer;
          transition: var(--transition-smooth);
          box-shadow: 0 4px 14px rgba(242, 200, 121, 0.25);
          margin-top: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 52px;
        }

        .btn-submit:hover {
          background: #f7d894;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(242, 200, 121, 0.35);
        }

        .btn-submit.success {
          background: #9fd6ad;
          color: #1c522f;
          box-shadow: none;
          cursor: not-allowed;
        }

        .form-footnote {
          font-size: 0.78rem;
          color: var(--text-muted);
          line-height: 1.45;
          text-align: center;
          margin-top: 4px;
        }

        /* Contact details side panel */
        .contact-title {
          font-family: 'Fraunces', serif;
          font-size: 1.6rem;
          color: var(--ivory);
          margin-bottom: 8px;
          font-weight: 600;
        }

        .contact-subtitle {
          font-size: 0.9rem;
          color: var(--ivory-dim);
          line-height: 1.6;
          margin-bottom: 34px;
        }

        .contact-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-bottom: 34px;
        }

        .contact-link-row {
          display: flex;
          align-items: center;
          gap: 16px;
          text-decoration: none;
          color: inherit;
        }

        .icon-badge {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: rgba(242, 200, 121, 0.1);
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
          transition: var(--transition-smooth);
        }

        .contact-link-row:hover .icon-badge {
          background: var(--gold);
          color: var(--curtain-dark);
          transform: scale(1.06);
        }

        .contact-label {
          font-family: 'Space Mono', monospace;
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--rose);
          font-weight: 700;
          margin-bottom: 2px;
          display: block;
        }

        .contact-value {
          font-weight: 700;
          font-size: 1.05rem;
          color: var(--ivory);
          line-height: 1.2;
          transition: var(--transition-smooth);
        }

        .contact-link-row:hover .contact-value {
          color: var(--gold);
        }

        /* Maps layout with CSS desaturation filter */
        .map-frame-wrapper {
          border-radius: 8px;
          overflow: hidden;
          position: relative;
          border: 1px solid rgba(242, 200, 121, 0.12);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3);
          margin-bottom: 30px;
        }

        .desaturated-dark-map {
          /* Elegant dark CSS filters applied to map iframe */
          filter: invert(90%) hue-rotate(185deg) saturate(65%) brightness(92%) contrast(90%);
          opacity: 0.9;
        }

        .map-corner-label {
          position: absolute;
          top: 14px;
          left: 14px;
          background: rgba(31, 15, 26, 0.85);
          color: var(--ivory);
          font-family: 'Space Mono', monospace;
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          padding: 6px 12px;
          border-radius: 4px;
          border: 1px solid rgba(242, 200, 121, 0.2);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          pointer-events: none;
        }

        .quiet-trust-line {
          font-family: 'Space Mono', monospace;
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--gold);
          letter-spacing: 0.1em;
          text-align: left;
        }

        /* Mobile layout stacks */
        @media (max-width: 960px) {
          .grid-booking {
            grid-template-columns: 1fr;
            gap: 50px;
          }
          .map-frame-wrapper {
            margin-bottom: 24px;
          }
        }

        @media (max-width: 640px) {
          .form-card {
            padding: 24px 20px;
          }
          .row-2 {
            grid-template-columns: 1fr;
          }
          .contact-title {
            text-align: center;
          }
          .contact-subtitle {
            text-align: center;
            margin-bottom: 24px;
          }
          .quiet-trust-line {
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}
