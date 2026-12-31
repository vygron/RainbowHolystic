import type { Metadata, Viewport } from "next";
import { Laila, Mukta } from "next/font/google";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

// latin-ext carries the ₹ sign
const laila = Laila({
  variable: "--font-laila",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
});

const mukta = Mukta({
  variable: "--font-mukta",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rainbow Holystic Foundation — Your divine child was born divine",
    template: "%s — Rainbow Holystic Foundation",
  },
  description:
    "The Rainbow Lotus Quest: an 11-day awareness programme for children aged 3+, in about 10 happy minutes a day. Journey alone or together with the Divine Sisters Life Vision Journey for women.",
  openGraph: { type: "website", siteName: "Rainbow Holystic Foundation", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${laila.variable} ${mukta.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
