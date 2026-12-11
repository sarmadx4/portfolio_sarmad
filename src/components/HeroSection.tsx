"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { StarfieldCanvas } from "./StarfieldCanvas";
import { ProceduralSun } from "./ProceduralSun";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const skyBgRef = useRef<HTMLDivElement>(null);
  const starsWrapRef = useRef<HTMLDivElement>(null);
  const darkenRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const sunWrapRef = useRef<HTMLDivElement>(null);
  const sunInnerRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.set(darkenRef.current, { opacity: 0 });
      gsap.set(copyRef.current, { filter: "blur(0px)", opacity: 1 });
      gsap.set(sunWrapRef.current, { "--ecl-x": "140%", opacity: 1 });
      gsap.set(sunInnerRef.current, { filter: "brightness(1.04)" });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          },
        },
      });

      // Fade out left floating craft badge
      tl.to(
        badgeRef.current,
        {
          opacity: 0,
          x: -24,
          duration: 0.3,
        },
        0
      );

      // Exact moon-style CSS mask crescent eclipse sweeping in from the right
      tl.to(
        sunWrapRef.current,
        {
          "--ecl-x": "50%",
          duration: 0.78,
        },
        0.02
      );

      // Gently dim sun intensity as crescent narrows
      tl.to(
        sunInnerRef.current,
        {
          filter: "brightness(0.76)",
          duration: 0.6,
        },
        0.05
      );

      // Outer solar bloom fades as eclipse advances
      tl.to(
        bloomRef.current,
        {
          opacity: 0,
          duration: 0.45,
        },
        0.05
      );

      // Low-opacity SARMAD watermark fades out
      tl.to(
        watermarkRef.current,
        {
          opacity: 0,
          duration: 0.45,
        },
        0.1
      );

      // Headline blurs out smoothly without sliding
      tl.to(
        copyRef.current,
        {
          filter: "blur(14px)",
          opacity: 0,
          duration: 0.45,
        },
        0.12
      );

      // Deep space background darkens cleanly into pure #000 totality
      tl.to(
        darkenRef.current,
        {
          opacity: 1,
          duration: 0.7,
        },
        0.15
      );

      // Breathing solar corona dims into totality (stays visible behind crescent first)
      tl.to(
        haloRef.current,
        {
          opacity: 0,
          scale: 0.85,
          duration: 0.45,
        },
        0.4
      );

      // Stars fade into pure black for #manifest handoff
      tl.to(
        starsWrapRef.current,
        {
          opacity: 0,
          duration: 0.3,
        },
        0.55
      );

      // Extinguish residual eclipsed edge cleanly at totality
      tl.to(
        sunWrapRef.current,
        {
          opacity: 0,
          duration: 0.1,
        },
        0.76
      );

      // Seamless black-to-black handoff so #hero never scrolls visibly over #manifest
      tl.to(
        stageRef.current,
        {
          opacity: 0,
          duration: 0.1,
        },
        0.9
      );
    }, section);

    return () => ctx.revert();
  }, []);

  // Exact CSS mask crescent eclipse (matching the moon eclipse behavior)
  // Sun photosphere occupies 68% of the container (radius = 34% of container width)
  const sunMaskStyle = {
    "--ecl-x": "140%",
    "--sun-r": "calc(clamp(295px, 31vw, 425px) * 0.36)",
    WebkitMaskImage:
      "radial-gradient(circle at var(--ecl-x) 50%, transparent var(--sun-r), #000 calc(var(--sun-r) + 2px))",
    maskImage:
      "radial-gradient(circle at var(--ecl-x) 50%, transparent var(--sun-r), #000 calc(var(--sun-r) + 2px))",
  } as CSSProperties;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative z-20 h-[250lvh] w-full bg-transparent"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-[100lvh] w-full flex-col justify-between overflow-hidden bg-black"
      >
        {/* Ultra-deep obsidian space background */}
        <div
          ref={skyBgRef}
          aria-hidden="true"
          className="sky-space pointer-events-none absolute inset-0"
        />

        {/* Three.js deep-space starfield with subtle depth parallax */}
        <div ref={starsWrapRef} className="pointer-events-none absolute inset-0">
          <StarfieldCanvas scrollProgressRef={scrollProgressRef} />
        </div>

        {/* Scroll-driven darkness veil above space image, below sun */}
        <div
          ref={darkenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-black opacity-0"
        />

        {/* Oversized low-opacity SARMAD watermark anchored low so the headline pops cleanly */}
        <div
          ref={watermarkRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex justify-center overflow-hidden select-none"
          style={{
            WebkitMaskImage:
              "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.32) 55%, transparent 100%)",
            maskImage:
              "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.32) 55%, transparent 100%)",
          }}
        >
          <span
            className="text-[22vw] leading-none font-normal tracking-[0.02em] whitespace-nowrap uppercase"
            style={{
              color: "rgba(255, 255, 255, 0.032)",
              transform: "translateY(42%)",
            }}
          >
            SARMAD
          </span>
        </div>

        {/* Left floating minimalist craft badge */}
        <div
          ref={badgeRef}
          className="surface-modulo pointer-events-none fixed top-1/2 left-0 z-30 hidden -translate-y-1/2 rounded-r-[10px] px-2.5 py-4 backdrop-blur-md sm:flex"
          style={{ writingMode: "vertical-rl" }}
        >
          <span className="rotate-180 text-[11px] font-medium tracking-[0.16em] text-white/75 uppercase">
            Sarmad Ali — Interactive Portfolio &apos;26
          </span>
        </div>

        {/* Centerpiece: Live WebGL Boiling Sun + Natural Rising Plume + Moon-Style CSS Crescent Eclipse */}
        <div className="pointer-events-none relative z-[5] flex flex-1 items-center justify-center pt-[7vh] pb-0">
          <div className="relative flex items-center justify-center">
            {/* Wide soft golden-orange solar corona animated with halo-respira */}
            <div
              ref={haloRef}
              aria-hidden="true"
              className="pointer-events-none absolute h-[clamp(520px,62vw,840px)] w-[clamp(520px,62vw,840px)] rounded-full blur-2xl"
            >
              <div
                className="h-full w-full rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,148,42,0.34) 0%, rgba(235,92,16,0.16) 28%, rgba(145,40,6,0.05) 54%, transparent 72%)",
                  animation: "halo-respira 5.6s ease-in-out infinite",
                }}
              />
            </div>

            {/* Inner fiery solar atmosphere bloom */}
            <div
              ref={bloomRef}
              aria-hidden="true"
              className="pointer-events-none absolute h-[clamp(195px,20.5vw,285px)] w-[clamp(195px,20.5vw,285px)] scale-[1.1] rounded-full bg-[#ff9b2f]/40 blur-[26px]"
              style={{
                boxShadow:
                  "0 0 85px 24px rgba(255,134,32,0.45), 0 0 210px 80px rgba(220,76,12,0.22)",
              }}
            />

            {/* CSS-masked live WebGL Sun */}
            <div
              ref={sunWrapRef}
              className="relative h-[clamp(295px,31vw,425px)] w-[clamp(295px,31vw,425px)]"
              style={sunMaskStyle}
            >
              <div
                ref={sunInnerRef}
                className="h-full w-full"
                style={{ filter: "brightness(1.04)" }}
              >
                <ProceduralSun className="h-full w-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-center editorial H1 */}
        <div
          ref={copyRef}
          className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 pb-14 text-center md:px-12 md:pb-[74px]"
        >
          <h1 className="text-[clamp(32px,4.2vw,54px)] leading-[1.16] font-normal tracking-[-0.02em] text-[#f3f6fa] drop-shadow-[0_4px_28px_rgba(0,0,0,0.85)]">
            Don&apos;t let ordinary templates eclipse your digital presence.
          </h1>
        </div>
      </div>
    </section>
  );
}
