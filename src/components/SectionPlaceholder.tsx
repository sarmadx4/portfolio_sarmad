import Link from "next/link";

interface SectionPlaceholderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function SectionPlaceholder({
  eyebrow,
  title,
  description,
}: SectionPlaceholderProps) {
  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_15%,#161e29_0%,#0a0a0a_65%)] px-6 pt-32 pb-20 md:px-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[6vh] flex justify-center overflow-hidden select-none"
      >
        <span className="whitespace-nowrap text-[14.2vw] leading-none font-semibold tracking-[-0.04em] text-white/[0.035] uppercase">
          SARMAD ALI
        </span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-4xl">
        <p className="text-[12px] font-medium tracking-[0.18em] text-white/45 uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-4 text-[clamp(32px,4.4vw,56px)] leading-[1.15] font-medium tracking-[-0.015em] text-[#ecf0f6]">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/60">
          {description}
        </p>
        <div className="mt-10">
          <Link
            href="/"
            className="cta-paren inline-flex items-center gap-1.5 text-[14px] font-medium text-white/85 hover:text-white"
          >
            <span className="cta-paren-left" aria-hidden="true">
              (
            </span>
            <span>Back to Home</span>
            <span className="cta-paren-right" aria-hidden="true">
              )
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
