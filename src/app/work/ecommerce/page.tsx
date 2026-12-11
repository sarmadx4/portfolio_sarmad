import type { Metadata } from "next";
import { EditorialPageLayout } from "@/components/EditorialPageLayout";

export const metadata: Metadata = {
  title: "E-Commerce & Interactive UI",
};

export default function EcommerceWorkPage() {
  return (
    <EditorialPageLayout
      eyebrow="Work / E-Commerce"
      title="High-craft storefronts engineered to elevate perceived value."
      lead="Tactile product discovery, fluid variant switching, and conversion-focused checkout interfaces that blend editorial luxury with measurable revenue performance."
      watermark="COMMERCE"
      meta={[
        { label: "Discipline", value: "Storefronts & UI Systems" },
        { label: "Core Stack", value: "Next.js, Headless Commerce" },
        { label: "Conversion", value: "Sub-second Interactions" },
        { label: "Focus", value: "Tactile Product Craft" },
      ]}
      sectionLabel="Selected Storefront Systems"
      cards={[
        {
          tag: "Botanical Wellness",
          year: "2026",
          title: "NutraGrow Flagship Store",
          description:
            "Editorial storefront featuring instant variant previews, ingredient transparency drawers, and an ultra-fast slide-over cart.",
          metrics: ["Headless UI", "+34% AOV", "Instant Cart"],
        },
        {
          tag: "Automotive Tech",
          year: "2026",
          title: "TireVertex Configurator",
          description:
            "Interactive fitment selector paired with real-time 3D product inspection so buyers configure specifications with total confidence.",
          metrics: ["3D Configurator", "Next.js", "Edge Cached"],
        },
        {
          tag: "Sustainable Hardware",
          year: "2025",
          title: "EverReady Eco Direct",
          description:
            "Streamlined DTC product launch system with live savings calculators, bundle builders, and crisp micro-feedback.",
          metrics: ["DTC System", "Interactive Calc", "TypeScript"],
        },
      ]}
      pillarsLabel="Commerce Craft Principles"
      pillars={[
        {
          number: "01",
          title: "Frictionless Micro-Interactions",
          detail:
            "Every swatch click, quantity step, and drawer open responds immediately with intentional motion—turning browsing into a tactile experience.",
        },
        {
          number: "02",
          title: "Editorial Storytelling Meets PDP",
          detail:
            "Product detail pages balance rich visual proof with clear hierarchy so visitors grasp value within seconds without hunting for specs.",
        },
        {
          number: "03",
          title: "Speed That Converts",
          detail:
            "Static shell prerendering, optimized media loading, and lean client bundles keep page transitions snappy on every device.",
        },
      ]}
      nextRoute={{
        label: "Explore Studio",
        title: "About Sarmad Ali",
        href: "/about",
      }}
    />
  );
}
