import type { Metadata } from "next";
import { EditorialPageLayout } from "@/components/EditorialPageLayout";

export const metadata: Metadata = {
  title: "Lab & Experiments",
};

export default function LabPage() {
  return (
    <EditorialPageLayout
      eyebrow="Studio / Lab"
      title="Shader prototypes, kinetic type & optical UI studies."
      lead="An ongoing playground exploring real-time GLSL physics, fluted-glass refraction, and scroll-driven micro-interactions before they evolve into client flagships."
      watermark="LAB"
      meta={[
        { label: "Format", value: "Interactive Prototypes" },
        { label: "Medium", value: "GLSL, CSS Masks, GSAP" },
        { label: "Cadence", value: "Continuous R&D" },
        { label: "Purpose", value: "Pushing Browser Craft" },
      ]}
      sectionLabel="Featured Lab Studies"
      cards={[
        {
          tag: "Study 01 / GLSL",
          year: "2026",
          title: "3D Spherical Solar Convection",
          description:
            "Real-time ridged-fBM plasma granulation with periodic single-plume eruptions that curl and spill back onto the solar limb.",
          metrics: ["Fragment Shader", "Domain Warp", "60fps"],
        },
        {
          tag: "Study 02 / Optical UI",
          year: "2026",
          title: "10-Strip Fluted Glass Portrait",
          description:
            "Pure CSS vertical slice refraction with staggered horizontal scale offsets that ease cleanly into optical alignment on hover.",
          metrics: ["CSS Transforms", "Zero Canvas", "Cubic Bezier"],
        },
        {
          tag: "Study 03 / Kinetic Type",
          year: "2026",
          title: "Blur-to-Focus Editorial Beam",
          description:
            "Scroll-scrubbed word-by-word optical blur choreography paired with a descending solar beam and dynamic dark-to-light sky handoff.",
          metrics: ["ScrollTrigger", "Filter Blur", "Sticky Runway"],
        },
      ]}
      pillarsLabel="Why Experiment"
      pillars={[
        {
          number: "01",
          title: "Original Motion Language",
          detail:
            "Prototyping small ideas in isolation uncovers signature transitions and tactile patterns you won't find in off-the-shelf UI kits.",
        },
        {
          number: "02",
          title: "Performance Benchmarking",
          detail:
            "Every shader and DOM technique is stress-tested for frame pacing and GPU cost long before it ships on a client production site.",
        },
        {
          number: "03",
          title: "Cross-Pollination",
          detail:
            "Techniques born in the lab—from custom scrollbars to optical masks—directly power the flagship experiences built for partners.",
        },
      ]}
      nextRoute={{
        label: "Start a Conversation",
        title: "Contact Sarmad Ali",
        href: "/contact",
      }}
    />
  );
}
