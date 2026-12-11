import type { Metadata } from "next";
import { SectionPlaceholder } from "@/components/SectionPlaceholder";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <SectionPlaceholder
      eyebrow="Contact"
      title="Let's build something extraordinary."
      description="Available for select creative web development, 3D/WebGL, and interactive UI collaborations."
    />
  );
}
