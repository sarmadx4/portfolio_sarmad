"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";

const SCOPES = [
  "3D & WebGL Experience",
  "Creative Web Development",
  "E-Commerce & Interactive UI",
  "Full Brand Portfolio",
];

const BUDGETS = ["$3k – $8k", "$8k – $15k", "$15k – $30k", "$30k+"];

export function ContactForm() {
  const [selectedScope, setSelectedScope] = useState(SCOPES[0]);
  const [selectedBudget, setSelectedBudget] = useState(BUDGETS[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="surface-modulo flex flex-col items-start rounded-[16px] p-8 md:p-10">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-400">
          <Check size={18} />
        </div>
        <h2 className="mt-6 text-[26px] font-medium tracking-[-0.015em] text-white">
          Inquiry received, {name}.
        </h2>
        <p className="mt-3 max-w-lg text-[15px] leading-[1.6] text-white/60">
          Thank you for reaching out regarding{" "}
          <span className="text-white/90">{selectedScope}</span> (
          {selectedBudget}). I typically respond within 24 hours with next steps
          and availability.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setBrief("");
          }}
          className="cta-paren mt-8 inline-flex cursor-pointer items-center gap-1.5 text-[14px] font-medium text-white/85 hover:text-white"
        >
          <span className="cta-paren-left" aria-hidden="true">
            (
          </span>
          <span>Send another note</span>
          <span className="cta-paren-right" aria-hidden="true">
            )
          </span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="surface-modulo flex flex-col gap-7 rounded-[16px] p-7 md:p-10"
    >
      <div>
        <label className="block text-[11px] font-medium tracking-[0.16em] text-white/40 uppercase">
          Project Focus
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          {SCOPES.map((scope) => {
            const active = selectedScope === scope;
            return (
              <button
                key={scope}
                type="button"
                onClick={() => setSelectedScope(scope)}
                className={`cursor-pointer rounded-full px-3.5 py-2 text-[13px] transition-colors duration-200 ${
                  active
                    ? "bg-white text-[#0a0a0a] font-medium"
                    : "bg-white/[0.05] text-white/70 hover:bg-white/[0.1] hover:text-white"
                }`}
              >
                {scope}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="block text-[11px] font-medium tracking-[0.16em] text-white/40 uppercase">
          Estimated Investment
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          {BUDGETS.map((budget) => {
            const active = selectedBudget === budget;
            return (
              <button
                key={budget}
                type="button"
                onClick={() => setSelectedBudget(budget)}
                className={`cursor-pointer rounded-full px-3.5 py-2 text-[13px] transition-colors duration-200 ${
                  active
                    ? "bg-white text-[#0a0a0a] font-medium"
                    : "bg-white/[0.05] text-white/70 hover:bg-white/[0.1] hover:text-white"
                }`}
              >
                {budget}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[11px] font-medium tracking-[0.16em] text-white/40 uppercase"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className="mt-2.5 w-full rounded-[10px] bg-white/[0.04] px-4 py-3 text-[14.5px] text-white placeholder:text-white/25 focus:bg-white/[0.07] focus:outline-none"
            style={{ boxShadow: "var(--borde-modulo)" }}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-[11px] font-medium tracking-[0.16em] text-white/40 uppercase"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@brand.com"
            className="mt-2.5 w-full rounded-[10px] bg-white/[0.04] px-4 py-3 text-[14.5px] text-white placeholder:text-white/25 focus:bg-white/[0.07] focus:outline-none"
            style={{ boxShadow: "var(--borde-modulo)" }}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-brief"
          className="block text-[11px] font-medium tracking-[0.16em] text-white/40 uppercase"
        >
          Project Brief
        </label>
        <textarea
          id="contact-brief"
          rows={4}
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder="Tell me about your timeline, goals, and what makes this launch special..."
          className="mt-2.5 w-full resize-none rounded-[10px] bg-white/[0.04] px-4 py-3 text-[14.5px] text-white placeholder:text-white/25 focus:bg-white/[0.07] focus:outline-none"
          style={{ boxShadow: "var(--borde-modulo)" }}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <span className="text-[12.5px] text-white/40">
          Direct response within 24h — Lahore / Worldwide
        </span>
        <button
          type="submit"
          className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-medium text-[#0a0a0a] transition-transform duration-300 hover:scale-[1.02]"
          style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
        >
          <span>Send Inquiry</span>
          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>
      </div>
    </form>
  );
}
