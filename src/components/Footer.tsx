"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HEADLINE =
  "There is only one way to see what your digital presence is capable of";

const HEADLINE_WORDS = HEADLINE.split(" ");

const WORK_LINKS = [
  { label: "3D & WebGL", href: "/work/webgl" },
  { label: "Creative Web Dev", href: "/work/web-dev" },
  { label: "E-Commerce", href: "/work/ecommerce" },
];

const STUDIO_LINKS = [
  { label: "About", href: "/about" },
  { label: "Lab", href: "/lab" },
  { label: "Contact", href: "/contact" },
];

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/sarmadx4" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const headline = headlineRef.current;
    if (!footer || !headline) return;

    const mainEl = document.getElementById("main-content");
    if (!mainEl) return;

    const ctx = gsap.context(() => {
      const chars = gsap.utils.toArray<HTMLSpanElement>(
        headline.querySelectorAll("[data-footer-char]")
      );

      gsap.set(chars, {
        opacity: 0.14,
        y: 10,
        filter: "blur(3px)",
      });

      gsap.to(chars, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        stagger: 0.015,
        ease: "none",
        scrollTrigger: {
          trigger: mainEl,
          start: "bottom bottom",
          end: () => `+=${Math.max(window.innerHeight * 0.85, 420)}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="fixed inset-x-0 bottom-0 z-0 flex min-h-[98svh] flex-col justify-between overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,#1a2433_0%,#0b0f15_46%,#040608_100%)] text-[#fafafa]"
    >
      {/* Subtle top horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[72vw] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(166,194,230,0.14)_0%,transparent_72%)] blur-2xl"
      />

      {/* Main 3-zone editorial grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 gap-12 px-6 pt-28 pb-10 md:px-12 md:pt-36 lg:grid-cols-12 lg:items-start lg:gap-8">
        {/* Left column: Availability, Socials, Recognition */}
        <div className="flex flex-col gap-8 lg:col-span-3">
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] text-white/35 uppercase">
              Availability
            </p>
            <div className="mt-2.5 flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"
              />
              <p className="text-[14px] leading-[1.5] text-white/80">
                Lahore / Worldwide — Available for Q1/Q2 2027
              </p>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] text-white/35 uppercase">
              Social
            </p>
            <ul className="mt-2.5 flex flex-col gap-1.5">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[14px] text-white/70 transition-colors duration-200 hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      size={13}
                      className="text-white/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      style={{
                        transitionTimingFunction:
                          "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] text-white/35 uppercase">
              Recognition
            </p>
            <div className="surface-modulo mt-2.5 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-[12px] text-white/80">
              <span className="font-semibold tracking-[-0.02em] text-white">
                W.
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-white/15" />
              <span className="text-white/65">Interactive Craft &apos;26</span>
            </div>
          </div>
        </div>

        {/* Center stage: Split-character headline + ( Contact us ) CTA */}
        <div className="flex flex-col items-start lg:col-span-6 lg:items-center lg:text-center">
          <h2
            ref={headlineRef}
            className="max-w-2xl text-[clamp(28px,3.4vw,48px)] leading-[1.18] font-normal tracking-[-0.02em] text-[#eef2f7]"
          >
            {HEADLINE_WORDS.map((word, wordIdx) => (
              <span
                key={`${word}-${wordIdx}`}
                className="mr-[0.26em] inline-block whitespace-nowrap last:mr-0"
              >
                {word.split("").map((char, charIdx) => (
                  <span
                    key={`${wordIdx}-${charIdx}`}
                    data-footer-char
                    className="inline-block will-change-[opacity,transform,filter]"
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </h2>

          <Link
            href="/contact"
            className="cta-paren mt-9 inline-flex items-center gap-2 text-[17px] font-medium tracking-[-0.01em] text-white/90 transition-colors duration-200 hover:text-white"
          >
            <span className="cta-paren-left" aria-hidden="true">
              (
            </span>
            <span>Contact us</span>
            <span className="cta-paren-right" aria-hidden="true">
              )
            </span>
          </Link>
        </div>

        {/* Right columns: Work & Studio links */}
        <div className="grid grid-cols-2 gap-8 lg:col-span-3 lg:justify-items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] text-white/35 uppercase">
              Work
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              {WORK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[14px] text-white/70 transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] text-white/35 uppercase">
              Studio
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              {STUDIO_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[14px] text-white/70 transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom edge: Massive full-bleed white SARMAD ALI display wordmark anchored flush */}
      <div className="relative z-10 w-full overflow-hidden select-none">
        <div className="flex w-full justify-center">
          <span className="-mb-[0.08em] whitespace-nowrap text-[14.6vw] leading-[0.84] font-semibold tracking-[-0.04em] text-white uppercase">
            SARMAD ALI
          </span>
        </div>
      </div>
    </footer>
  );
}
