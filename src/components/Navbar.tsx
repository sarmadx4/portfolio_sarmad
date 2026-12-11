"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Plus } from "lucide-react";

type MenuKey = "work" | "studio" | null;

interface NavLinkItem {
  label: string;
  href: string;
  description: string;
}

const MENU_ITEMS: Record<Exclude<MenuKey, null>, NavLinkItem[]> = {
  work: [
    {
      label: "3D & WebGL Experiences",
      href: "/work/webgl",
      description: "Real-time shaders, Three.js scenes & spatial web",
    },
    {
      label: "Creative Web Development",
      href: "/work/web-dev",
      description: "Editorial architecture, fluid motion & Next.js builds",
    },
    {
      label: "E-Commerce & Interactive UI",
      href: "/work/ecommerce",
      description: "High-craft storefronts & conversion-focused systems",
    },
  ],
  studio: [
    {
      label: "About",
      href: "/about",
      description: "Background, philosophy & creative engineering process",
    },
    {
      label: "Lab & Experiments",
      href: "/lab",
      description: "Interactive prototypes, GLSL studies & UI explorations",
    },
  ],
};

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [renderedMenu, setRenderedMenu] = useState<Exclude<MenuKey, null>>("work");
  const [isNavHidden, setIsNavHidden] = useState(false);
  const pathname = usePathname();

  const isOpen = openMenu !== null && !isNavHidden;

  const toggleMenu = (key: Exclude<MenuKey, null>) => {
    setOpenMenu((prev) => {
      if (prev === key) return null;
      setRenderedMenu(key);
      return key;
    });
  };

  const closeMenu = () => setOpenMenu(null);

  useEffect(() => {
    setOpenMenu(null);
    setIsNavHidden(false);
  }, [pathname]);

  useEffect(() => {
    const handleNavVisibility = (event: Event) => {
      const customEvent = event as CustomEvent<{ hidden?: boolean }>;
      const hidden = Boolean(customEvent.detail?.hidden);
      setIsNavHidden(hidden);
      if (hidden) {
        setOpenMenu(null);
      }
    };

    window.addEventListener("sarmad:nav-visibility", handleNavVisibility);
    return () =>
      window.removeEventListener("sarmad:nav-visibility", handleNavVisibility);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const activeItems = MENU_ITEMS[renderedMenu];

  return (
    <>
      {/* Full-screen backdrop scrim */}
      <div
        aria-hidden="true"
        onClick={closeMenu}
        className={`fixed inset-0 z-20 bg-black/45 backdrop-blur-[6px] transition-opacity duration-[260ms] ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)" }}
      />

      {/* Top-left brand mark */}
      <Link
        href="/"
        onClick={closeMenu}
        className="fixed top-[36px] left-6 z-[70] inline-flex items-center gap-2 text-[15px] font-medium tracking-[0.14em] text-white uppercase transition-opacity duration-300 hover:opacity-75 md:left-12"
        style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
      >
        <span>Sarmad Ali</span>
      </Link>

      {/* Top-right dark glass navigation pill */}
      <header
        aria-hidden={isNavHidden}
        className={`fixed top-[30px] right-6 z-30 transition-[opacity,transform] duration-500 md:right-12 ${
          isNavHidden
            ? "pointer-events-none -translate-y-4 opacity-0"
            : "pointer-events-auto translate-y-0 opacity-100"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
      >
        <nav
          aria-label="Primary navigation"
          className="surface-modulo overflow-hidden rounded-[14px] backdrop-blur-md transition-[width] duration-300"
          style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
        >
          {/* Top trigger row */}
          <div className="flex items-center gap-1 px-2.5 py-2 sm:gap-2 sm:px-3.5">
            <button
              type="button"
              onClick={() => toggleMenu("work")}
              aria-expanded={openMenu === "work"}
              aria-controls="nav-dropdown-panel"
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                openMenu === "work"
                  ? "text-white"
                  : "text-white/75 hover:text-white"
              }`}
            >
              <span>Work</span>
              <Plus
                size={13}
                strokeWidth={2}
                className="transition-transform duration-300"
                style={{
                  transform:
                    openMenu === "work" ? "rotate(45deg)" : "rotate(0deg)",
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            </button>

            <button
              type="button"
              onClick={() => toggleMenu("studio")}
              aria-expanded={openMenu === "studio"}
              aria-controls="nav-dropdown-panel"
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                openMenu === "studio"
                  ? "text-white"
                  : "text-white/75 hover:text-white"
              }`}
            >
              <span>Studio</span>
              <Plus
                size={13}
                strokeWidth={2}
                className="transition-transform duration-300"
                style={{
                  transform:
                    openMenu === "studio" ? "rotate(45deg)" : "rotate(0deg)",
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            </button>

            <span
              aria-hidden="true"
              className="mx-0.5 h-3.5 w-px bg-white/10"
            />

            <Link
              href="/contact"
              onClick={closeMenu}
              className="cta-paren inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-white/90 transition-colors duration-200 hover:text-white"
            >
              <span className="cta-paren-left" aria-hidden="true">
                (
              </span>
              <span>Contact</span>
              <span className="cta-paren-right" aria-hidden="true">
                )
              </span>
            </Link>
          </div>

          {/* Expandable dropdown drawer */}
          <div
            id="nav-dropdown-panel"
            aria-hidden={!isOpen}
            className="grid transition-[grid-template-rows,opacity] duration-300"
            style={{
              gridTemplateRows: isOpen ? "1fr" : "0fr",
              opacity: isOpen ? 1 : 0,
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <div className="overflow-hidden">
              <div className="border-t border-white/[0.08] px-3 pt-2.5 pb-3.5">
                <p className="px-2 pb-2 text-[11px] font-medium tracking-[0.12em] text-white/35 uppercase">
                  {renderedMenu === "work" ? "Selected Capabilities" : "Studio"}
                </p>
                <ul className="flex flex-col gap-0.5">
                  {activeItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeMenu}
                          tabIndex={isOpen ? 0 : -1}
                          className={`group flex items-start justify-between gap-6 rounded-lg px-2 py-2.5 transition-colors duration-200 ${
                            isActive
                              ? "bg-white/[0.07] text-white"
                              : "text-white/80 hover:bg-white/[0.05] hover:text-white"
                          }`}
                        >
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[14px] font-medium tracking-[-0.01em]">
                              {item.label}
                            </span>
                            <span className="text-[12px] text-white/45 transition-colors duration-200 group-hover:text-white/65">
                              {item.description}
                            </span>
                          </div>
                          <ArrowUpRight
                            size={14}
                            className="mt-0.5 shrink-0 text-white/35 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                            style={{
                              transitionTimingFunction:
                                "cubic-bezier(0.22, 1, 0.36, 1)",
                            }}
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
