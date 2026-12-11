"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ShowcaseBrand {
  id: string;
  name: string;
  tagline: string;
  renderWordmark: () => React.ReactNode;
}

const INTRO_HEADING =
  "Some of the brands and founders I've partnered with along the way.";
const INTRO_WORDS = INTRO_HEADING.split(" ");

const BRANDS: ShowcaseBrand[] = [
  {
    id: "tirevertex",
    name: "TireVertex",
    tagline:
      "Real-time 3D tread inspection and interactive WebGL commerce architecture.",
    renderWordmark: () => (
      <svg
        viewBox="0 0 420 72"
        className="h-[clamp(56px,7vw,96px)] w-auto text-[#2c3644]"
        fill="none"
        aria-label="TireVertex"
      >
        <path
          d="M14 14L34 58L54 14"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="square"
        />
        <path
          d="M23 14L34 38L45 14"
          stroke="currentColor"
          strokeWidth="2"
          opacity="0.45"
        />
        <text
          x="70"
          y="50"
          fill="currentColor"
          fontSize="44"
          fontWeight="600"
          letterSpacing="-0.03em"
          fontFamily="var(--font-instrument-sans), sans-serif"
        >
          TIREVERTEX
        </text>
      </svg>
    ),
  },
  {
    id: "nutragrow",
    name: "NutraGrow",
    tagline:
      "High-conversion botanical e-commerce engineered for tactile product clarity.",
    renderWordmark: () => (
      <svg
        viewBox="0 0 400 72"
        className="h-[clamp(56px,7vw,96px)] w-auto text-[#2c3644]"
        fill="none"
        aria-label="NutraGrow"
      >
        <circle cx="32" cy="36" r="18" stroke="currentColor" strokeWidth="3" />
        <path
          d="M32 54V22M32 36C32 27 40 22 48 22"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <text
          x="68"
          y="50"
          fill="currentColor"
          fontSize="44"
          fontWeight="500"
          letterSpacing="-0.025em"
          fontFamily="var(--font-instrument-sans), sans-serif"
        >
          NutraGrow
        </text>
      </svg>
    ),
  },
  {
    id: "dreamframe",
    name: "DreamFrame",
    tagline:
      "Spatial cinema portfolio powered by custom GLSL shaders and fluid motion.",
    renderWordmark: () => (
      <svg
        viewBox="0 0 430 72"
        className="h-[clamp(56px,7vw,96px)] w-auto text-[#2c3644]"
        fill="none"
        aria-label="DreamFrame"
      >
        <rect
          x="12"
          y="16"
          width="40"
          height="40"
          stroke="currentColor"
          strokeWidth="3.2"
        />
        <rect
          x="22"
          y="26"
          width="20"
          height="20"
          fill="currentColor"
          opacity="0.18"
        />
        <text
          x="70"
          y="49"
          fill="currentColor"
          fontSize="43"
          fontWeight="600"
          letterSpacing="-0.03em"
          fontFamily="var(--font-instrument-sans), sans-serif"
        >
          DREAMFRAME
        </text>
      </svg>
    ),
  },
  {
    id: "alpine-eva",
    name: "Alpine Eva",
    tagline:
      "Atmospheric alpine hospitality platform with scroll-choreographed storytelling.",
    renderWordmark: () => (
      <svg
        viewBox="0 0 390 72"
        className="h-[clamp(56px,7vw,96px)] w-auto text-[#2c3644]"
        fill="none"
        aria-label="Alpine Eva"
      >
        <path
          d="M12 52L30 18L44 42L52 28L64 52H12Z"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="miter"
        />
        <text
          x="82"
          y="50"
          fill="currentColor"
          fontSize="43"
          fontWeight="400"
          fontStyle="italic"
          letterSpacing="-0.015em"
          fontFamily="var(--font-instrument-sans), sans-serif"
        >
          Alpine Eva
        </text>
      </svg>
    ),
  },
  {
    id: "everready-eco",
    name: "EverReady Eco",
    tagline:
      "Clean energy product ecosystem designed for rapid global comprehension.",
    renderWordmark: () => (
      <svg
        viewBox="0 0 460 72"
        className="h-[clamp(56px,7vw,96px)] w-auto text-[#2c3644]"
        fill="none"
        aria-label="EverReady Eco"
      >
        <path
          d="M36 14L18 39H34L28 58L50 31H34L36 14Z"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <text
          x="68"
          y="50"
          fill="currentColor"
          fontSize="42"
          fontWeight="500"
          letterSpacing="-0.025em"
          fontFamily="var(--font-instrument-sans), sans-serif"
        >
          EverReady Eco
        </text>
      </svg>
    ),
  },
  {
    id: "interactive-lab",
    name: "Interactive Lab",
    tagline:
      "Experimental WebGL studies, kinetic typography, and bespoke UI prototypes.",
    renderWordmark: () => (
      <svg
        viewBox="0 0 460 72"
        className="h-[clamp(56px,7vw,96px)] w-auto text-[#2c3644]"
        fill="none"
        aria-label="Interactive Lab"
      >
        <circle cx="24" cy="24" r="5" fill="currentColor" />
        <circle cx="44" cy="24" r="5" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="24" cy="46" r="5" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="44" cy="46" r="5" fill="currentColor" />
        <text
          x="68"
          y="50"
          fill="currentColor"
          fontSize="41"
          fontWeight="600"
          letterSpacing="0.02em"
          fontFamily="var(--font-instrument-sans), sans-serif"
        >
          INTERACTIVE LAB
        </text>
      </svg>
    ),
  },
];

// 3x duplicated horizontal track (18 items total); middle copy is indices 6..11
const TICKER_ITEMS = [
  ...BRANDS.map((b, i) => ({ ...b, copy: 0, brandIndex: i })),
  ...BRANDS.map((b, i) => ({ ...b, copy: 1, brandIndex: i })),
  ...BRANDS.map((b, i) => ({ ...b, copy: 2, brandIndex: i })),
];

const MIDDLE_START = BRANDS.length;
const MIDDLE_END = BRANDS.length * 2 - 1;

export function ShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const showcaseBgRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLHeadingElement>(null);
  const tickerStripRef = useRef<HTMLDivElement>(null);
  const tickerRowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const activeIndexRef = useRef(-1);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const showcaseBg = showcaseBgRef.current;
    const intro = introRef.current;
    const tickerStrip = tickerStripRef.current;
    const tickerRow = tickerRowRef.current;
    const track = trackRef.current;
    if (
      !section ||
      !stage ||
      !showcaseBg ||
      !intro ||
      !tickerStrip ||
      !tickerRow ||
      !track
    )
      return;

    const getTranslateRange = () => {
      const firstMid = itemRefs.current[MIDDLE_START];
      const lastMid = itemRefs.current[MIDDLE_END];
      if (!firstMid || !lastMid) {
        return { startX: 0, endX: -1200 };
      }

      const viewportCenter = window.innerWidth / 2;
      const firstCenter = firstMid.offsetLeft + firstMid.offsetWidth / 2;
      const lastCenter = lastMid.offsetLeft + lastMid.offsetWidth / 2;

      return {
        startX: viewportCenter - firstCenter,
        endX: viewportCenter - lastCenter,
      };
    };

    const ctx = gsap.context(() => {
      const introWords = gsap.utils.toArray<HTMLSpanElement>(
        intro.querySelectorAll("[data-intro-word]")
      );

      gsap.set(stage, { opacity: 1 });
      gsap.set(showcaseBg, { opacity: 0 });
      gsap.set(tickerStrip, { opacity: 0 });
      gsap.set(intro, { opacity: 1, filter: "blur(0px)" });
      gsap.set(introWords, { opacity: 0, filter: "blur(6px)" });
      gsap.set(tickerRow, { opacity: 0 });

      const initialRange = getTranslateRange();
      gsap.set(track, { x: initialRange.startX });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            let nextIndex = -1;
            if (p >= 0.27) {
              const tickerProgress = Math.min(
                1,
                Math.max(0, (p - 0.3) / 0.54)
              );
              nextIndex = Math.round(tickerProgress * (BRANDS.length - 1));
            }

            if (nextIndex !== activeIndexRef.current) {
              activeIndexRef.current = nextIndex;
              setActiveIndex(nextIndex);
            }
          },
        },
      });

      // 0.05 -> 0.09: Take over silver sky & hairline seamlessly right after "engineering." fades out
      tl.to(
        [showcaseBg, tickerStrip],
        {
          opacity: 1,
          duration: 0.04,
        },
        0.05
      );

      // 0.03 -> 0.16: Intro heading words reveal sequentially blur -> sharp (syncing with "engineering." exit)
      const introDuration = 0.04;
      const introSpan = 0.16 - 0.03 - introDuration;
      const introStep =
        introWords.length > 1 ? introSpan / (introWords.length - 1) : 0;

      introWords.forEach((word, index) => {
        tl.to(
          word,
          {
            opacity: 1,
            filter: "blur(0px)",
            duration: introDuration,
          },
          0.03 + index * introStep
        );
      });

      // 0.20 -> 0.25: Intro heading blurs out before brands enter
      tl.to(
        intro,
        {
          opacity: 0,
          filter: "blur(8px)",
          duration: 0.05,
        },
        0.2
      );

      // 0.25 -> 0.29: Ticker track wrapper fades in (border-top line stays visible throughout)
      tl.to(
        tickerRow,
        {
          opacity: 1,
          duration: 0.04,
        },
        0.25
      );

      // 0.30 -> 0.84: Scroll-scrubbed horizontal ticker translating middle-copy items across viewport center
      tl.fromTo(
        track,
        {
          x: () => getTranslateRange().startX,
        },
        {
          x: () => getTranslateRange().endX,
          duration: 0.54,
        },
        0.3
      );

      // 0.88 -> 1.0: Gentle fade out as #how-we-work (-200vh overlap) enters in pure black
      tl.to(
        stage,
        {
          opacity: 0,
          duration: 0.12,
        },
        0.88
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="relative z-10 -mt-[220vh] h-[1100vh] w-full"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-[100dvh] w-full flex-col justify-between overflow-hidden"
      >
        {/* Showcase silver sky backdrop fades in right after #manifest's "engineering." fades out */}
        <div
          ref={showcaseBgRef}
          aria-hidden="true"
          className="sky-silver pointer-events-none absolute inset-0 z-0 opacity-0"
        />

        {/* Top breathing spacer for fixed chrome */}
        <div className="relative z-10 h-24 shrink-0" />

        {/* Center stage: Intro heading followed by 6 featured project/client brands */}
        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-6 md:px-12">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
            <h2
              ref={introRef}
              className="max-w-3xl text-center text-[clamp(28px,3.2vw,44px)] leading-[1.25] font-medium tracking-[-0.01em] text-[#2c3644] will-change-[opacity,filter]"
            >
              {INTRO_WORDS.map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  data-intro-word
                  className="mr-[0.28em] inline-block will-change-[opacity,filter] last:mr-0"
                >
                  {word}
                </span>
              ))}
            </h2>
          </div>

          {BRANDS.map((brand, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={brand.id}
                aria-hidden={!isActive}
                className="absolute inset-0 flex flex-col items-center justify-center text-center will-change-[opacity,filter,transform]"
                style={{
                  opacity: isActive ? 1 : 0,
                  filter: isActive ? "blur(0px)" : "blur(6px)",
                  transform: isActive
                    ? "translate3d(0, 0, 0) scale(1)"
                    : "translate3d(0, 10px, 0) scale(0.985)",
                  pointerEvents: isActive ? "auto" : "none",
                  transition:
                    "opacity 480ms cubic-bezier(0.22, 1, 0.36, 1), filter 480ms cubic-bezier(0.22, 1, 0.36, 1), transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <div className="flex items-center justify-center">
                  {brand.renderWordmark()}
                </div>

                <p className="mt-8 max-w-xl text-[clamp(18px,1.9vw,26px)] leading-[1.4] font-normal tracking-[-0.01em] text-[#3a4552]">
                  {brand.tagline}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom scroll-scrubbed ticker strip (border-top fades in with showcaseBg; inner wrapper fades in for brands) */}
        <div
          ref={tickerStripRef}
          className="relative z-10 flex w-full shrink-0 items-center overflow-hidden opacity-0"
          style={{
            height: "clamp(140px, 16vh, 200px)",
            borderTop: "1px solid rgba(31, 40, 50, 0.18)",
          }}
        >
          <div ref={tickerRowRef} className="w-full opacity-0">
            <div
              ref={trackRef}
              className="flex w-max items-center will-change-transform"
              style={{
                gap: "clamp(48px, 6vw, 110px)",
                fontSize: "clamp(20px, 1.62vw, 28px)",
              }}
            >
              {TICKER_ITEMS.map((item, idx) => {
                const isCenteredActive =
                  activeIndex >= 0 &&
                  item.copy === 1 &&
                  item.brandIndex === activeIndex;
                return (
                  <span
                    key={`${item.id}-${item.copy}`}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    className="shrink-0 whitespace-nowrap tracking-[-0.015em] transition-colors duration-300 select-none"
                    style={{
                      color: isCenteredActive
                        ? "#11161d"
                        : "rgba(17, 22, 29, 0.35)",
                      fontWeight: isCenteredActive ? 500 : 400,
                      transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    {item.name}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
