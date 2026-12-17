import type { Metadata, Viewport } from "next";
import { Anybody, Hanken_Grotesk } from "next/font/google";
import { Footer, Header } from "./_components/chrome";
import { SITE_URL } from "./site";
import "./globals.css";

// The same two faces the app is set in.
const anybody = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anybody",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const description =
  "Start a workout at the same moment as friends in other cities and watch each other’s distance live. Fitrybe records runs, rides and 32 other activities, and gives your group a weekly goal to share.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Fitrybe: train together, wherever you are", template: "%s | Fitrybe" },
  description,
  openGraph: {
    type: "website",
    siteName: "Fitrybe",
    title: "Train together, wherever you are",
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#dde0e5" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anybody.variable} ${hanken.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
