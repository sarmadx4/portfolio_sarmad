import type { Metadata } from "next";
import { SectionPlaceholder } from "@/components/SectionPlaceholder";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <SectionPlaceholder
      eyebrow="Studio / About"
      title="About Sarmad Ali"
      description="Independent creative designer and web developer focused on atmospheric interfaces, motion engineering, and modern web craft."
    />
  );
}
