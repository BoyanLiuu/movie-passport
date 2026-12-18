import type { Metadata, Viewport } from "next";
import { Cinzel, Spectral } from "next/font/google";
import "./globals.css";

// Engraved roman capitals for names and captions; a screen roman for reading. Both self-hosted
// by next/font at build time (no request to Google from the browser). Only the cuts in use:
// Cinzel 400 and 500 (actions, the mark); Spectral 400 upright and italic, with latin-ext for
// names such as Kieślowski.
const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500"],
});
const spectral = Spectral({
  variable: "--font-spectral",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
});

const title = "Movie Passport";
const description =
  "Travel the world through films: an interactive 3D globe for exploring movies country by country.";

// Share cards need absolute image URLs — LinkedIn, Slack and iMessage all refuse
// to resolve a relative one. On Vercel the deployment supplies its own host so
// previews card correctly too; the fallback is the production domain.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://movie-passport-eight.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: title,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "The Movie Passport globe, silver countries marked with film posters, over the title Movie Passport.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cinzel.variable} ${spectral.variable} h-full antialiased`}>
      <body className="h-full overflow-hidden font-serif">{children}</body>
    </html>
  );
}
