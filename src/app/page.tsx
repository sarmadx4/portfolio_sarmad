import { HeroSection } from "@/components/HeroSection";
import { ManifestSection } from "@/components/ManifestSection";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { HowWeWorkSection } from "@/components/HowWeWorkSection";

export default function HomePage() {
  return (
    <div className="relative bg-black text-[#fafafa]">
      <HeroSection />
      <ManifestSection />
      <ShowcaseSection />
      <HowWeWorkSection />
    </div>
  );
}
