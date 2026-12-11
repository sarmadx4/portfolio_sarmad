import type { Metadata } from "next";
import { EditorialPageLayout } from "@/components/EditorialPageLayout";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <EditorialPageLayout
      eyebrow="Studio / About"
      title="Independent creative developer & designer focused on clarity."
      lead="Based in Lahore and partnering with ambitious founders worldwide, I bridge the gap between art direction and full-stack engineering—building bespoke 3D interfaces and motion-rich web products."
      watermark="SARMAD"
      meta={[
        { label: "Location", value: "Lahore / Worldwide" },
        { label: "Role", value: "Creative Developer & Designer" },
        { label: "Specialty", value: "WebGL, Motion & Next.js" },
        { label: "Status", value: "Open for Q1/Q2 2027" },
      ]}
      sectionLabel="Core Capabilities"
      cards={[
        {
          tag: "01 / Direction",
          title: "Visual & Motion Systems",
          description:
            "Translating brand positioning into distinctive atmospheric palettes, editorial type scales, and bespoke scroll choreography.",
          metrics: ["Art Direction", "Typography", "Motion Spec"],
        },
        {
          tag: "02 / Engineering",
          title: "Interactive Front-End",
          description:
            "Shipping resilient Next.js + TypeScript codebases integrated with GSAP ScrollTrigger, Lenis physics, and Three.js shaders.",
          metrics: ["Next.js", "GSAP", "Three.js"],
        },
        {
          tag: "03 / Partnership",
          title: "Founder-Direct Collaboration",
          description:
            "Working directly with decision-makers—no layers of account management—from first prototype to production deployment.",
          metrics: ["Direct Access", "Rapid Prototypes", "Full Launch"],
        },
      ]}
      pillarsLabel="How I Work"
      pillars={[
        {
          number: "01",
          title: "Brand Clarity First",
          detail:
            "Animation and 3D only matter when they amplify your core story. Every visual choice is anchored to making your product unmistakable.",
        },
        {
          number: "02",
          title: "Design in the Browser",
          detail:
            "Rather than handing off static mockups that lose magic in code, I prototype motion, shaders, and timing directly in the live browser.",
        },
        {
          number: "03",
          title: "Obsessive Polish",
          detail:
            "From sub-pixel hairlines and film grain to keyboard escape states and 60fps scroll curves, the smallest details define premium craft.",
        },
      ]}
      nextRoute={{
        label: "Explore Experiments",
        title: "Lab & Experiments",
        href: "/lab",
      }}
    />
  );
}
