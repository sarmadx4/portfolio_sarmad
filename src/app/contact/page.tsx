import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
};

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/sarmadx4" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
];

export default function ContactPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,#17202d_0%,#090c11_48%,#000000_100%)] px-6 pt-36 pb-28 text-[#fafafa] md:px-12 md:pt-44">
      <div className="relative z-10 mx-auto max-w-6xl">
        <p className="text-[12px] font-medium tracking-[0.18em] text-white/45 uppercase">
          Contact / New Inquiry
        </p>
        <h1 className="mt-5 max-w-3xl text-[clamp(36px,5vw,66px)] leading-[1.08] font-normal tracking-[-0.025em] text-[#f2f5fa]">
          Let&apos;s build something unforgettable together.
        </h1>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Studio Details */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-4">
            <div className="flex flex-col gap-8">
              <div>
                <p className="text-[11px] font-medium tracking-[0.16em] text-white/35 uppercase">
                  Studio Status
                </p>
                <div className="mt-2.5 flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"
                  />
                  <p className="text-[15px] leading-[1.55] text-white/80">
                    Lahore / Worldwide — Available for Q1/Q2 2027
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-medium tracking-[0.16em] text-white/35 uppercase">
                  Direct Email
                </p>
                <a
                  href="mailto:hello@sarmadali.studio"
                  className="mt-2 inline-block text-[16px] text-white/85 transition-colors duration-200 hover:text-white"
                >
                  hello@sarmadali.studio
                </a>
              </div>

              <div>
                <p className="text-[11px] font-medium tracking-[0.16em] text-white/35 uppercase">
                  Social
                </p>
                <ul className="mt-2.5 flex flex-col gap-2">
                  {SOCIALS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-[15px] text-white/70 transition-colors duration-200 hover:text-white"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight
                          size={14}
                          className="text-white/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/"
                className="cta-paren inline-flex items-center gap-1.5 text-[14px] font-medium text-white/75 hover:text-white"
              >
                <span className="cta-paren-left" aria-hidden="true">
                  (
                </span>
                <span>Back to Home</span>
                <span className="cta-paren-right" aria-hidden="true">
                  )
                </span>
              </Link>
            </div>
          </div>

          {/* Right Interactive Inquiry Form */}
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
