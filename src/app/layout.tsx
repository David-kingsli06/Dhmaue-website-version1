import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import "./globals.css";

const display = Red_Hat_Display({ subsets: ["latin"], variable: "--font-red-hat", display: "swap" });
const text = Red_Hat_Text({ subsets: ["latin"], variable: "--font-red-hat-text", display: "swap" });

export const metadata: Metadata = {
  title: "P156R | Design Haus Medy, architecture and interiors in Dubai",
  description:
    "P156R, a private residence in the UAE by Design Haus Medy. Architecture, interior and landscape design for luxury homes, hotels and commercial spaces.",
};
export const viewport: Viewport = { themeColor: "#070b18", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <a href="#project" className="skip">Skip to project</a>
        <SmoothScroll>{children}</SmoothScroll>
        <Cursor />
      </body>
    </html>
  );
}
