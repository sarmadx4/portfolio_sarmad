import type { Metadata } from "next";
import { SectionPlaceholder } from "@/components/SectionPlaceholder";

export const metadata: Metadata = {
  title: "Lab & Experiments",
};

export default function LabPage() {
  return (
    <SectionPlaceholder
      eyebrow="Studio / Lab"
      title="Lab & Experiments"
      description="A playground for shader prototypes, kinetic typography studies, and experimental interface mechanics."
    />
  );
}
