import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface EditorialCardItem {
  tag: string;
  title: string;
  description: string;
  metrics: string[];
  year?: string;
}

export interface EditorialPillar {
  number: string;
  title: string;
  detail: string;
}

interface EditorialPageLayoutProps {
  eyebrow: string;
  title: string;
  lead: string;
  watermark: string;
  meta: { label: string; value: string }[];
  sectionLabel: string;
  cards: EditorialCardItem[];
  pillarsLabel: string;
  pillars: EditorialPillar[];
  nextRoute: { label: string; title: string; href: string };
}

export function EditorialPageLayout({
  eyebrow,
  title,
  lead,
  watermark,
  meta,
  sectionLabel,
  cards,
  pillarsLabel,
  pillars,
  nextRoute,
}: EditorialPageLayoutProps) {
  return (
    <div className="relative bg-black text-[#fafafa]">
      {/* Nocturnal Hero Header */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,#17202d_0%,#090c11_52%,#000000_100%)] px-6 pt-36 pb-24 md:px-12 md:pt-44 md:pb-28">
        {/* Oversized low-opacity watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center overflow-hidden select-none"
          style={{
            WebkitMaskImage:
              "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 60%, transparent 100%)",
            maskImage:
              "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 60%, transparent 100%)",
          }}
        >
          <span
            className="text-[19vw] leading-none font-normal tracking-[-0.02em] whitespace-nowrap uppercase"
            style={{
              color: "rgba(255, 255, 255, 0.028)",
              transform: "translateY(36%)",
            }}
          >
            {watermark}
          </span>
        </div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <p className="text-[12px] font-medium tracking-[0.18em] text-white/45 uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-5 max-w-4xl text-[clamp(36px,5.2vw,68px)] leading-[1.08] font-normal tracking-[-0.025em] text-[#f2f5fa]">
            {title}
          </h1>
          <p className="mt-7 max-w-2xl text-[clamp(16px,1.45vw,20px)] leading-[1.55] font-normal text-white/60">
            {lead}
          </p>

          {/* Metadata strip */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label}>
                <p className="text-[11px] font-medium tracking-[0.16em] text-white/35 uppercase">
                  {item.label}
                </p>
                <p className="mt-2 text-[14.5px] font-medium text-white/85">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Modulo Cards Grid */}
      <section className="relative border-t border-white/[0.06] bg-black px-6 py-24 md:px-12 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex items-end justify-between gap-4">
            <p className="text-[12px] font-medium tracking-[0.18em] text-white/40 uppercase">
              {sectionLabel}
            </p>
            <span className="text-[12px] text-white/30">
              0{cards.length} Selected
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {cards.map((card) => (
              <article
                key={card.title}
                className="surface-modulo group flex flex-col justify-between rounded-[14px] p-7 transition-transform duration-500 hover:-translate-y-1.5"
                style={{
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium tracking-[0.15em] text-white/40 uppercase">
                      {card.tag}
                    </span>
                    {card.year && (
                      <span className="text-[11px] text-white/30">
                        {card.year}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 text-[22px] leading-[1.25] font-medium tracking-[-0.015em] text-white">
                    {card.title}
                  </h2>

                  <p className="mt-3 text-[14.5px] leading-[1.6] text-white/55">
                    {card.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                  {card.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-full bg-white/[0.05] px-2.5 py-1 text-[11.5px] text-white/70"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture / Approach Pillars */}
      <section className="relative border-t border-white/[0.06] bg-black px-6 py-24 md:px-12 md:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="mb-12 text-[12px] font-medium tracking-[0.18em] text-white/40 uppercase">
            {pillarsLabel}
          </p>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="border-t border-white/[0.1] pt-6"
              >
                <span className="text-[12px] font-medium tracking-[0.16em] text-white/35">
                  {pillar.number}
                </span>
                <h3 className="mt-3 text-[20px] font-medium tracking-[-0.015em] text-white/95">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-white/55">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Next Route & Back Navigation */}
          <div className="mt-24 flex flex-col items-start justify-between gap-8 border-t border-white/[0.08] pt-12 sm:flex-row sm:items-end">
            <Link
              href="/"
              className="cta-paren inline-flex items-center gap-1.5 text-[14px] font-medium text-white/75 hover:text-white"
            >
              <span className="cta-paren-left" aria-hidden="true">
                (
              </span>
              <span>Back to Home</span>
              <span className="cta-paren-right" aria-hidden="true">
                )
              </span>
            </Link>

            <Link
              href={nextRoute.href}
              className="group flex flex-col items-start sm:items-end"
            >
              <span className="text-[11px] font-medium tracking-[0.16em] text-white/40 uppercase">
                {nextRoute.label}
              </span>
              <span className="mt-1.5 inline-flex items-center gap-2 text-[clamp(22px,2.5vw,32px)] font-normal tracking-[-0.015em] text-white/90 transition-colors duration-200 group-hover:text-white">
                <span>{nextRoute.title}</span>
                <ArrowUpRight
                  size={22}
                  className="text-white/45 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white"
                  style={{
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
