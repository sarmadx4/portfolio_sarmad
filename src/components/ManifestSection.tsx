"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT =
  "I partner with ambitious brands and founders to turn complex ideas into fluid, scroll-driven web experiences—blending WebGL craft, motion architecture, and clean full-stack engineering.";

const WORDS = STATEMENT.split(" ");

export function ManifestSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wordsWrapRef = useRef<HTMLHeadingElement>(null);
  const lightSkyRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const wordsWrap = wordsWrapRef.current;
    const line = lineRef.current;
    const dot = dotRef.current;
    if (!section || !stage || !wordsWrap || !line || !dot) return;

    const wordSpans = gsap.utils.toArray<HTMLSpanElement>(
      wordsWrap.querySelectorAll("[data-manifest-word]")
    );
    const lastWordSpan = wordSpans[wordSpans.length - 1];
    const precedingSpans = wordSpans.slice(0, -1);

    // Position the vertical line & glowing dot so the tip lands directly to the left of "engineering."
    const syncLineToLastWord = () => {
      if (!lastWordSpan || !stage || !line || !dot) return;
      const stageRect = stage.getBoundingClientRect();
      const wordRect = lastWordSpan.getBoundingClientRect();
      const tipY = wordRect.top - stageRect.top + wordRect.height * 0.52;
      const tipX = Math.max(24, wordRect.left - stageRect.left - 24);

      line.style.height = `${Math.max(120, tipY)}px`;
      line.style.left = `${tipX}px`;
      dot.style.top = `${Math.max(120, tipY)}px`;
      dot.style.left = `${tipX}px`;
    };

    syncLineToLastWord();
    window.addEventListener("resize", syncLineToLastWord);

    const ctx = gsap.context(() => {
      // Initialize every word at opacity 0 + 5px blur
      gsap.set(wordSpans, {
        opacity: 0,
        filter: "blur(5px)",
        y: 8,
      });

      if (lastWordSpan) {
        gsap.set(lastWordSpan, { color: "#fafafa" });
      }

      gsap.set(lightSkyRef.current, { opacity: 0 });
      gsap.set(line, { scaleY: 0, opacity: 1 });
      gsap.set(dot, { opacity: 0 });
      gsap.set(hairlineRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onRefresh: syncLineToLastWord,
        },
      });

      // 0.00 -> 0.05: Brief ~1s smooth-scroll beat of pure black right after the eclipse finishes
      // 0.05 -> 0.24: Scrub words sequentially into sharp white focus
      const revealStart = 0.05;
      const revealEnd = 0.24;
      const wordDuration = 0.045;
      const revealStep =
        wordSpans.length > 1
          ? (revealEnd - revealStart - wordDuration) / (wordSpans.length - 1)
          : 0;

      wordSpans.forEach((span, index) => {
        tl.to(
          span,
          {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            duration: wordDuration,
          },
          revealStart + index * revealStep
        );
      });

      // 0.26 -> 0.50: Glowing vertical line descends all the way down to the left of "engineering."
      tl.to(
        line,
        {
          scaleY: 1,
          duration: 0.24,
        },
        0.26
      );

      // 0.28 -> 0.50: All words BEFORE "engineering." blur out sequentially left to right
      const blurOutStart = 0.28;
      const blurOutEnd = 0.5;
      const blurOutDuration = 0.055;
      const blurOutStep =
        precedingSpans.length > 1
          ? (blurOutEnd - blurOutStart - blurOutDuration) /
            (precedingSpans.length - 1)
          : 0;

      precedingSpans.forEach((span, index) => {
        tl.to(
          span,
          {
            opacity: 0,
            filter: "blur(8px)",
            duration: blurOutDuration,
          },
          blurOutStart + index * blurOutStep
        );
      });

      // 0.46 -> 0.50: Glowing dot illuminates right beside "engineering."
      tl.to(
        dot,
        {
          opacity: 1,
          duration: 0.04,
        },
        0.46
      );

      // 0.48 -> 0.58: Sky brightens from pure #000 to silver
      tl.to(
        lightSkyRef.current,
        {
          opacity: 1,
          duration: 0.1,
        },
        0.48
      );

      // 0.48 -> 0.58: "engineering." transitions from white to dark slate/black so it stays crisp on silver
      if (lastWordSpan) {
        tl.to(
          lastWordSpan,
          {
            color: "#1a222c",
            duration: 0.1,
          },
          0.48
        );
      }

      // 0.52 -> 0.59: Horizon hairline fades in aligned with showcase ticker border
      tl.to(
        hairlineRef.current,
        {
          opacity: 1,
          duration: 0.07,
        },
        0.52
      );

      // 0.56 -> 0.61: Vertical line and tip dot dissolve while "engineering." remains visible
      tl.to(
        [line, dot],
        {
          opacity: 0,
          duration: 0.05,
        },
        0.56
      );

      // 0.67 -> 0.76: As #showcase intro ("Some of the brands...") begins appearing, "engineering." fades out smoothly
      if (lastWordSpan) {
        tl.to(
          lastWordSpan,
          {
            opacity: 0,
            filter: "blur(6px)",
            duration: 0.09,
          },
          0.67
        );
      }

      // 0.76 -> 1.0: Empty silver-sky hold so ScrollTrigger maps 0..1 1:1 with scroll progress
      tl.to({}, { duration: 0.24 }, 0.76);
    }, section);

    return () => {
      window.removeEventListener("resize", syncLineToLastWord);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="manifest"
      ref={sectionRef}
      className="relative z-10 -mt-[100lvh] h-[420svh] w-full bg-black"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-black px-6 md:px-12"
      >
        {/* Misty silver-slate radial sky layer */}
        <div
          ref={lightSkyRef}
          aria-hidden="true"
          className="sky-silver pointer-events-none absolute inset-0 opacity-0"
        />

        {/* Thin glowing solar beam descending to the left of "engineering." */}
        <div
          ref={lineRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 z-20 w-px origin-top"
          style={{
            height: "50svh",
            background:
              "linear-gradient(to bottom, rgba(255,110,20,0) 0%, rgba(255,142,36,0.78) 52%, rgba(255,226,136,0.98) 100%)",
            boxShadow:
              "0 0 10px rgba(255,134,30,0.72), 0 0 24px rgba(255,84,12,0.42)",
          }}
        />

        {/* Glowing solar flare tip dot aligned beside "engineering." */}
        <div
          ref={dotRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 z-20 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
          style={{
            top: "50svh",
            background:
              "radial-gradient(circle, rgba(255,248,214,1) 0%, rgba(255,172,52,0.88) 22%, rgba(255,94,16,0.42) 48%, transparent 74%)",
          }}
        />

        {/* Centered editorial statement split into inline-block word spans */}
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <h2
            ref={wordsWrapRef}
            className="text-[clamp(28px,3.2vw,44px)] leading-[1.32] font-medium tracking-[-0.01em] text-[#fafafa]"
          >
            {WORDS.map((word, index) => (
              <span
                key={`${word}-${index}`}
                data-manifest-word
                className="mr-[0.28em] inline-block will-change-[opacity,filter,transform] last:mr-0"
              >
                {word}
              </span>
            ))}
          </h2>
        </div>

        {/* Horizon hairline aligned with #showcase ticker top border */}
        <div
          ref={hairlineRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 z-10 h-px opacity-0"
          style={{
            bottom: "clamp(140px, 16vh, 200px)",
            background: "rgba(31, 40, 50, 0.18)",
          }}
        />
      </div>
    </section>
  );
}
