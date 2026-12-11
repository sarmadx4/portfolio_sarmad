import type { Metadata } from "next";
import { SectionPlaceholder } from "@/components/SectionPlaceholder";

export const metadata: Metadata = {
  title: "3D & WebGL Experiences",
};

export default function WebGLWorkPage() {
  return (
    <SectionPlaceholder
      eyebrow="Work / WebGL"
      title="3D & WebGL Experiences"
      description="Real-time Three.js environments, custom GLSL shaders, and interactive spatial storytelling engineered for smooth browser performance."
    />
  );
}
