import type { Metadata } from "next";
import { EditorialPageLayout } from "@/components/EditorialPageLayout";

export const metadata: Metadata = {
  title: "Creative Web Development",
};

export default function WebDevWorkPage() {
  return (
    <EditorialPageLayout
      eyebrow="Work / Creative Web Dev"
      title="Editorial web architecture where motion serves clarity."
      lead="Bespoke Next.js App Router applications built with fluid typography, negative-margin sticky choreography, and tactile micro-interactions that feel effortless."
      watermark="CRAFT"
      meta={[
        { label: "Discipline", value: "Creative Front-End" },
        { label: "Core Stack", value: "Next.js, Tailwind v4, GSAP" },
        { label: "Architecture", value: "App Router / RSC" },
        { label: "Focus", value: "Speed & Narrative Pacing" },
      ]}
      sectionLabel="Selected Creative Web Builds"
      cards={[
        {
          tag: "Hospitality Flagship",
          year: "2026",
          title: "Alpine Eva Retreat",
          description:
            "Dark-to-light atmospheric storytelling experience pairing sticky scroll runways with crisp editorial Swiss typography.",
          metrics: ["Next.js", "GSAP ScrollTrigger", "Lenis"],
        },
        {
          tag: "Clean Energy Brand",
          year: "2025",
          title: "EverReady Eco Platform",
          description:
            "Modular product ecosystem site engineered for instant comprehension, rapid page transitions, and zero layout shift.",
          metrics: ["Tailwind v4", "TypeScript", "99 Lighthouse"],
        },
        {
          tag: "Studio Identity",
          year: "2026",
          title: "Sarmad Ali Portfolio",
          description:
            "Multi-chapter scroll architecture featuring fluted-glass hover reveals, scroll-scrubbed tickers, and a curtain-reveal footer.",
          metrics: ["Next.js 16", "WebGL", "Custom Motion"],
        },
      ]}
      pillarsLabel="Engineering Philosophy"
      pillars={[
        {
          number: "01",
          title: "Zero-Seam Chapter Transitions",
          detail:
            "Overlapping sticky runways and synchronized atmospheric gradients guide users from dark nocturnal hooks into bright editorial showcases without jarring cuts.",
        },
        {
          number: "02",
          title: "Precision Easing & Timing",
          detail:
            "Custom cubic-bezier curves (0.22, 1, 0.36, 1) and linear scroll-scrubbed timelines keep every hover, drawer, and reveal feeling cohesive and tactile.",
        },
        {
          number: "03",
          title: "Production-Grade Foundations",
          detail:
            "Strict TypeScript, semantic HTML, accessible keyboard dismissal, and static prerendering ensure visual craft never compromises reliability.",
        },
      ]}
      nextRoute={{
        label: "Next Capability",
        title: "E-Commerce & Interactive UI",
        href: "/work/ecommerce",
      }}
    />
  );
}
