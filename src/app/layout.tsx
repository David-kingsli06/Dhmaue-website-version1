import type { Metadata, Viewport } from "next";
import { Archivo, Newsreader } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { site } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Design Haus Medy | Architecture and Interior Design, Dubai", template: "%s | Design Haus Medy" },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", images: ["/images/projects/p590h/06.webp"] },
};
export const viewport: Viewport = { themeColor: "#efebe4" };

// Runs before paint: the intro plays once per visit, and only when the visit starts on the home page.
const introScript = `try{if(location.pathname==="/"&&!sessionStorage.getItem("dhm-intro")){document.documentElement.dataset.intro="play";setTimeout(function(){delete document.documentElement.dataset.intro},3300)}sessionStorage.setItem("dhm-intro","1")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${newsreader.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="flex min-h-dvh flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-70 focus:bg-ink focus:px-4 focus:py-3 focus:text-white">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <Footer />
        <div className="intro" aria-hidden>
          <div className="intro-wall" />
          <div className="intro-mark" />
          <p className="intro-name">{site.name}</p>
        </div>
      </body>
    </html>
  );
}
