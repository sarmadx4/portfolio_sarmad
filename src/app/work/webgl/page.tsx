import type { Metadata } from "next";
import { EditorialPageLayout } from "@/components/EditorialPageLayout";

export const metadata: Metadata = {
  title: "3D & WebGL Experiences",
};

export default function WebGLWorkPage() {
  return (
    <EditorialPageLayout
      eyebrow="Work / 3D & WebGL"
      title="Real-time 3D worlds engineered for 60fps browser craft."
      lead="Custom GLSL shaders, interactive Three.js environments, and procedural light simulations designed to turn flagship product launches into unforgettable spatial narratives."
      watermark="WEBGL"
      meta={[
        { label: "Discipline", value: "3D & Shader Engineering" },
        { label: "Core Stack", value: "Three.js, GLSL, GSAP" },
        { label: "Performance", value: "60fps / Adaptive DPR" },
        { label: "Availability", value: "Q1 / Q2 2027" },
      ]}
      sectionLabel="Selected 3D & WebGL Case Studies"
      cards={[
        {
          tag: "Interactive 3D Commerce",
          year: "2026",
          title: "TireVertex 3D Inspector",
          description:
            "Real-time WebGL tread visualizer with PBR rubber materials, dynamic lighting presets, and scroll-synchronized camera choreography.",
          metrics: ["Three.js", "Custom PBR", "60fps Mobile"],
        },
        {
          tag: "Spatial Cinema",
          year: "2026",
          title: "DreamFrame Shader Reel",
          description:
            "Full-bleed refractive glass distortion gallery driven by custom fragment shaders and inertial Lenis scroll physics.",
          metrics: ["GLSL", "Post-Processing", "Lenis"],
        },
        {
          tag: "Procedural Atmosphere",
          year: "2026",
          title: "Solar Eclipse Observatory",
          description:
            "Domain-warped spherical plasma photosphere with organic prominence eruptions and real-time scroll-driven occultation.",
          metrics: ["WebGL2", "3D fBM", "ScrollTrigger"],
        },
      ]}
      pillarsLabel="Technical Architecture"
      pillars={[
        {
          number: "01",
          title: "Procedural Over Heavy Assets",
          detail:
            "Where possible, shaders and procedural math replace multi-megabyte textures—delivering instant first paint and razor-sharp visuals at any viewport scale.",
        },
        {
          number: "02",
          title: "Scroll-Choreographed Cameras",
          detail:
            "Every 3D camera path, uniform, and light transition is locked cleanly to Lenis and GSAP ScrollTrigger for deterministic, silky pacing.",
        },
        {
          number: "03",
          title: "Graceful Hardware Scaling",
          detail:
            "Adaptive pixel ratios, clean WebGL disposal, and GPU-friendly compositing ensure luxury aesthetics never overheat laptops or mobile devices.",
        },
      ]}
      nextRoute={{
        label: "Next Capability",
        title: "Creative Web Development",
        href: "/work/web-dev",
      }}
    />
  );
}
