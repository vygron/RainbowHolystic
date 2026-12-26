import type { Metadata, Viewport } from "next";
import { Laila, Mukta } from "next/font/google";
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
  title: {
    default: "Rainbow Holystic Foundation — Divine Life Vision Journeys",
    template: "%s — Rainbow Holystic Foundation",
  },
  description:
    "The Rainbow Lotus Quest for children and the Divine Sisters Life Vision Journey for women — two 11-day, self-paced journeys from Rainbow Holystic Foundation. Take one, or bloom together with the bundle.",
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${laila.variable} ${mukta.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
