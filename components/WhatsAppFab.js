"use client";

import React from "react";
import { MessageSquare } from "lucide-react";

export default function WhatsAppFab() {
  return (
    <>
      <a
        href="https://wa.me/919901708569?text=Hi!%20I'm%20interested%20in%20booking%20a%20celebration%20with%20Cherish%20Bang%20Celebrations%20✨"
        target="_blank"
        rel="noopener noreferrer"
        className="wa-fab"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare size={24} fill="var(--white)" />
      </a>

      <style jsx global>{`
        .wa-fab {
          position: fixed;
          bottom: 30px;
          right: 30px;
          z-index: 90;
          background: #25D366;
          color: var(--white);
          width: 58px;
          height: 58px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 24px rgba(37, 211, 102, 0.4);
          animation: pop-wa 2.4s ease-in-out infinite;
          transition: transform 0.3s ease, background-color 0.3s ease;
        }

        .wa-fab:hover {
          background: #20ba5a;
          transform: scale(1.08);
        }

        @keyframes pop-wa {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.08);
          }
        }
      `}</style>
    </>
  );
}
