import type { Metadata } from "next";
import { SectionPlaceholder } from "@/components/SectionPlaceholder";

export const metadata: Metadata = {
  title: "E-Commerce & Interactive UI",
};

export default function EcommerceWorkPage() {
  return (
    <SectionPlaceholder
      eyebrow="Work / E-Commerce"
      title="E-Commerce & Interactive UI"
      description="High-craft digital storefronts and interactive product interfaces built to elevate brand perception and conversion."
    />
  );
}
