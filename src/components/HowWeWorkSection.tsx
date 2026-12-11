"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FLUTED_SLICES = [
  { offsetX: -14, scaleX: 1.12 },
  { offsetX: 10, scaleX: 1.09 },
  { offsetX: -12, scaleX: 1.11 },
  { offsetX: 13, scaleX: 1.1 },
  { offsetX: -9, scaleX: 1.08 },
  { offsetX: 11, scaleX: 1.11 },
  { offsetX: -13, scaleX: 1.1 },
  { offsetX: 9, scaleX: 1.09 },
  { offsetX: -11, scaleX: 1.11 },
  { offsetX: 14, scaleX: 1.12 },
];

function dispatchNavVisibility(hidden: boolean) {
  window.dispatchEvent(
    new CustomEvent("sarmad:nav-visibility", { detail: { hidden } })
  );
}

export function HowWeWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [whoHovered, setWhoHovered] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const ctx = gsap.context(() => {
      const cols = colRefs.current.filter(Boolean) as HTMLDivElement[];

      gsap.set(stage, { opacity: 0 });
      gsap.set(cols, {
        clipPath: "inset(0% 50% 0% 50%)",
        opacity: 0.25,
      });

      // Auto-hide top-right nav pill while #how-we-work occupies the viewport
      ScrollTrigger.create({
        trigger: section,
        start: "top 15%",
        end: "bottom bottom",
        onEnter: () => dispatchNavVisibility(true),
        onEnterBack: () => dispatchNavVisibility(true),
        onLeave: () => dispatchNavVisibility(false),
        onLeaveBack: () => dispatchNavVisibility(false),
      });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      // 0% -> 24%: Crossfade pure #000 stage seamlessly over the tail of #showcase
      tl.to(
        stage,
        {
          opacity: 1,
          duration: 0.24,
        },
        0
      );

      // 22% -> 82%: Staggered vertical slit/blind expansion across all 4 columns
      cols.forEach((col, index) => {
        tl.to(
          col,
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.34,
          },
          0.22 + index * 0.08
        );
      });
    }, section);

    return () => {
      dispatchNavVisibility(false);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="how-we-work"
      ref={sectionRef}
      className="relative z-20 -mt-[200vh] h-[360vh] w-full bg-transparent"
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-screen w-full overflow-hidden bg-black p-3 md:p-4"
      >
        <div className="grid h-full w-full grid-cols-1 gap-3 md:grid-cols-4 md:gap-3.5">
          {/* Column 1: What I do (Top-aligned dark type over frosted silver fog -> liquid photo reveal) */}
          <div
            ref={(el) => {
              colRefs.current[0] = el;
            }}
            className="h-full w-full will-change-[clip-path,opacity]"
          >
            <Link
              href="/work/webgl"
              className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[6px] bg-[#d4dce5] p-6 md:p-8"
            >
              {/* High-contrast abstract liquid photography underneath */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: "url('/images/work-liquid.jpg')",
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />

              {/* Subtle dark contrast vignette revealed on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/45 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />

              {/* Frosted silver fog layer that clears on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(232,237,243,0.92)_0%,rgba(202,211,221,0.94)_100%)] backdrop-blur-[18px] transition-[opacity,backdrop-filter] duration-500 group-hover:opacity-0 group-hover:backdrop-blur-none"
                style={{
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />

              <h2
                className="relative z-10 text-[clamp(48px,6vw,88px)] leading-[1] font-medium tracking-[-0.02em] text-[#11161d] transition-colors duration-500 group-hover:text-white"
                style={{
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                What
                <br />I do
              </h2>

              <span
                className="relative z-10 text-[12px] font-medium tracking-[0.14em] text-[#11161d]/55 uppercase transition-colors duration-500 group-hover:text-white/80"
                style={{
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                3D &amp; WebGL →
              </span>
            </Link>
          </div>

          {/* Column 2: How I think (Bottom-aligned dark type over frosted silver fog -> cloud photo reveal) */}
          <div
            ref={(el) => {
              colRefs.current[1] = el;
            }}
            className="h-full w-full will-change-[clip-path,opacity]"
          >
            <Link
              href="/lab"
              className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[6px] bg-[#d4dce5] p-6 md:p-8"
            >
              {/* High-contrast abstract cloud photography underneath */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: "url('/images/think-clouds.jpg')",
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />

              {/* Subtle dark contrast vignette revealed on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/35 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />

              {/* Frosted silver fog layer that clears on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(226,232,239,0.92)_0%,rgba(196,205,216,0.95)_100%)] backdrop-blur-[18px] transition-[opacity,backdrop-filter] duration-500 group-hover:opacity-0 group-hover:backdrop-blur-none"
                style={{
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />

              <span
                className="relative z-10 text-[12px] font-medium tracking-[0.14em] text-[#11161d]/55 uppercase transition-colors duration-500 group-hover:text-white/80"
                style={{
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                Lab &amp; Experiments →
              </span>

              <h2
                className="relative z-10 text-[clamp(48px,6vw,88px)] leading-[1] font-medium tracking-[-0.02em] text-[#11161d] transition-colors duration-500 group-hover:text-white"
                style={{
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                How I
                <br />
                think
              </h2>
            </Link>
          </div>

          {/* Column 3: Who I am (Top-aligned white type over 10-strip fluted/reeded glass portrait) */}
          <div
            ref={(el) => {
              colRefs.current[2] = el;
            }}
            className="h-full w-full will-change-[clip-path,opacity]"
          >
            <Link
              href="/about"
              onMouseEnter={() => setWhoHovered(true)}
              onMouseLeave={() => setWhoHovered(false)}
              onFocus={() => setWhoHovered(true)}
              onBlur={() => setWhoHovered(false)}
              className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[6px] bg-[#0a0c10] p-6 md:p-8"
            >
              {/* 10 vertical fluted/reeded glass refraction strips */}
              <div
                aria-hidden="true"
                className="absolute inset-0 grid grid-cols-10 overflow-hidden"
              >
                {FLUTED_SLICES.map((slice, index) => (
                  <div
                    key={index}
                    className="relative h-full w-full overflow-hidden"
                  >
                    <div
                      className="h-full w-[1000%] bg-cover bg-center will-change-transform"
                      style={{
                        backgroundImage: "url('/images/who-portrait.jpg')",
                        marginLeft: `-${index * 100}%`,
                        transform: whoHovered
                          ? "translate3d(0px, 0, 0) scaleX(1)"
                          : `translate3d(${slice.offsetX}px, 0, 0) scaleX(${slice.scaleX})`,
                        transition:
                          "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    />
                    {/* Subtle fluted glass specular rib highlight */}
                    <div
                      className="pointer-events-none absolute inset-0 border-r border-white/[0.08] bg-gradient-to-r from-white/[0.06] via-transparent to-black/20 transition-opacity duration-700"
                      style={{
                        opacity: whoHovered ? 0.15 : 0.85,
                        transitionTimingFunction:
                          "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Atmospheric gradient for crisp white heading legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/65"
              />

              <h2 className="relative z-10 text-[clamp(48px,6vw,88px)] leading-[1] font-medium tracking-[-0.02em] text-white">
                Who
                <br />I am
              </h2>

              <span className="relative z-10 text-[12px] font-medium tracking-[0.14em] text-white/65 uppercase transition-colors duration-300 group-hover:text-white">
                About Sarmad Ali →
              </span>
            </Link>
          </div>

          {/* Column 4: Shorter editorial manifesto panel on #0d1013 with --borde-modulo inset border */}
          <div
            ref={(el) => {
              colRefs.current[3] = el;
            }}
            className="flex h-full w-full items-end will-change-[clip-path,opacity]"
          >
            <div
              className="flex h-full w-full flex-col justify-between rounded-[6px] bg-[#0d1013] p-6 md:h-[66%] md:p-8"
              style={{ boxShadow: "var(--borde-modulo)" }}
            >
              <span className="text-[11px] font-medium tracking-[0.18em] text-white/35 uppercase">
                Sarmad Ali — Practice
              </span>

              <p className="text-[clamp(18px,1.5vw,23px)] leading-[1.42] font-normal tracking-[-0.01em] text-white/85">
                &ldquo;Sarmad Ali is an independent creative developer and
                designer crafting bespoke 3D interfaces, always keeping brand
                clarity at the core.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
