import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://cherishbangcelebrations.com"),
  title: "Cherish Bang Celebrations | Private Theatre & Outdoor Events, Hesaraghatta",
  description: "Private theatre screenings, candlelight dinners, birthday and baby shower decor, and proposal setups in Hesaraghatta, Bangalore. Elegant celebrations starting at ₹199.",
  keywords: "Private Theatre Bangalore, Event Decor Hesaraghatta, Birthday Decor Bangalore, Candlelight Dinner Hesaraghatta, Proposal Decor Bangalore, Baby Shower Decor, Cherish Bang Celebrations",
  openGraph: {
    title: "Cherish Bang Celebrations | Private Theatre & Event Styling",
    description: "Elegant celebrations in Hesaraghatta, Bangalore starting at ₹199. Fully managed private theatre screenings, dinners, and proposals.",
    url: "https://cherishbangcelebrations.com",
    siteName: "Cherish Bang Celebrations",
    images: [
      {
        url: "/images/hero_backdrop.png",
        width: 1200,
        height: 630,
        alt: "Cherish Bang Celebrations Premium Event Decor",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>{children}</body>
    </html>
  );
}
