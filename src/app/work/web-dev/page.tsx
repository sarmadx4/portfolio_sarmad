import type { Metadata } from "next";
import { SectionPlaceholder } from "@/components/SectionPlaceholder";

export const metadata: Metadata = {
  title: "Creative Web Development",
};

export default function WebDevWorkPage() {
  return (
    <SectionPlaceholder
      eyebrow="Work / Web Development"
      title="Creative Web Development"
      description="Bespoke Next.js applications with editorial typography, GSAP ScrollTrigger choreography, and tactile micro-interactions."
    />
  );
}
