import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { FilmGrain } from "@/components/FilmGrain";
import { CustomScrollbar } from "@/components/CustomScrollbar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-instrument-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sarmad Ali — Creative Design & Web Development",
    template: "%s — Sarmad Ali",
  },
  description:
    "Portfolio of Sarmad Ali — 3D & WebGL experiences, creative web development, and interactive digital craft.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSans.variable} dark antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#0a0a0a] font-sans text-[#fafafa] selection:bg-white/20 selection:text-white"
      >
        <SmoothScrollProvider>
          <Navbar />
          <CustomScrollbar />
          <FilmGrain />
          <main id="main-content" className="relative z-10 mb-[98svh] bg-black">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
