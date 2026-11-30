"use client";

import Image from "next/image";
import { useState, useEffect, useRef, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BriefcaseBusiness, GraduationCap, Menu, Phone, X } from "lucide-react";

type Mode = "business" | "academic";

const navItems = [
  { label: "Profile", href: "#about" },
  { label: "Method", href: "#method" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

interface NavigationProps {
  mode: Mode;
}

export default function Navigation({ mode }: NavigationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const isProfilePage = pathname === "/hoang.nguyen/business";
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const pendingScrollCleanup = useRef<(() => void) | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 100);
      if (pathname.startsWith("/hoang.nguyen/business/projects/")) {
        setActiveSection("projects");
        return;
      }
      const sections = navItems.map((item) => item.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(sections[i]);
          return;
        }
      }
      setActiveSection("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const scrollTo = useCallback((href: string) => {
    setMobileOpen(false);
    pendingScrollCleanup.current?.();
    if (mode === "academic" || !isProfilePage) {
      router.push(`/hoang.nguyen/business${href}`, { scroll: false });
      return;
    }
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    const precedingSections = Array.from(document.querySelectorAll<HTMLElement>("[data-lazy-section]"))
      .filter((section) => section === target || Boolean(section.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING));
    let frame: number | null = null;
    let cancelled = false;
    const observer = new MutationObserver(scrollWhenReady);
    function scrollWhenReady() {
      if (!precedingSections.every((section) => section.querySelector(":scope > section"))) return;
      observer.disconnect();
      frame = window.requestAnimationFrame(() => {
        frame = window.requestAnimationFrame(() => {
          // Flush layout after lazy content mounts so all font faces are
          // requested before measuring a destination with custom typography.
          target?.getBoundingClientRect();
          void document.fonts.ready.then(() => {
            if (cancelled) return;
            frame = window.requestAnimationFrame(() => {
              target?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
              frame = null;
            });
          });
        });
      });
    }
    pendingScrollCleanup.current = () => {
      cancelled = true;
      observer.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
    observer.observe(document.getElementById("main-content") ?? document.body, { childList: true, subtree: true });
    window.dispatchEvent(
      new CustomEvent("lazy-section-request", { detail: href.slice(1) })
    );
    scrollWhenReady();
  }, [mode, router, isProfilePage]);

  useEffect(() => {
    const hash = window.location.hash;
    const frame = mode === "business" && isProfilePage && navItems.some((item) => item.href === hash)
      ? window.requestAnimationFrame(() => scrollTo(hash))
      : null;
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      pendingScrollCleanup.current?.();
    };
  }, [mode, isProfilePage, scrollTo]);

  const switchMode = (nextMode: Mode) => {
    setMobileOpen(false);
    if (nextMode === "academic") {
      router.push("/hoang.nguyen/academic");
    } else {
      router.push("/hoang.nguyen/business");
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 anim-fade-up ${
          isScrolled ? "py-3" : "py-4"
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
          <div className={`flex items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 gap-6 ${
            mode === "academic"
              ? "border-line bg-bg/80 shadow-[0_4px_24px_rgba(0,0,0,0.06)] backdrop-blur-[28px]"
              : isScrolled
                ? "border-line bg-bg/78 shadow-[0_24px_80px_rgba(0,0,0,0.4)] backdrop-blur-[28px]"
                : "border-transparent bg-transparent shadow-none backdrop-blur-0"
          }`}>

            {/* Logo + Desktop nav items grouped */}
            <div className="flex items-center gap-6">
              <a
                href={isProfilePage ? "#top" : "/hoang.nguyen/business"}
                onClick={(e) => {
                  e.preventDefault();
                  if (!isProfilePage) {
                    router.push("/hoang.nguyen/business");
                    return;
                  }
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="relative z-10 flex items-center shrink-0"
              >
                <Image
                  src="/assets/logo.svg"
                  alt="Williens logo"
                  width={124}
                  height={34}
                  priority
                  className="h-8 w-auto"
                />
              </a>

              <div className="hidden xl:flex items-center gap-1 rounded-full px-1.5 py-1.5 transition-all duration-500">
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => scrollTo(item.href)}
                    className={`relative px-2.5 py-2 rounded-full font-mono text-[13px] tracking-[0.02em] uppercase transition-all duration-300 ${
                      activeSection === item.href.slice(1)
                        ? "text-gold"
                        : "text-text-muted hover:text-text-primary"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>


            {/* Desktop right side: call button */}
            <div className="hidden xl:flex items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-1">
                <button
                  onClick={() => switchMode("business")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase transition-all ${
                    mode === "business"
                      ? "bg-gold text-bg"
                      : "text-text-muted hover:text-text-primary"
                  }`}
                  aria-pressed={mode === "business"}
                >
                  <BriefcaseBusiness size={12} />
                  Product
                </button>
                <button
                  onClick={() => switchMode("academic")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase transition-all ${
                    mode === "academic"
                      ? "bg-gold text-bg"
                      : "text-text-muted hover:text-text-primary"
                  }`}
                  aria-pressed={mode === "academic"}
                >
                  <GraduationCap size={12} />
                  Academic
                </button>
              </div>
              <button
                onClick={() => { window.location.href = "tel:0929822369"; }}
                className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.1em] uppercase px-5 py-2 rounded-full border border-gold/25 bg-gold/10 text-gold hover:bg-gold hover:text-bg transition-all duration-300 z-10"
              >
                <Phone size={13} />
                Call 0929 822 369
              </button>
            </div>

            {/* Mobile right side: call + menu */}
            <div className="flex items-center gap-2 xl:hidden">
              <a
                href="tel:0929822369"
                className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.08em] uppercase px-3 py-2 rounded-full border border-gold/25 bg-gold/10 text-gold"
                aria-label="Call 0929 822 369"
              >
                <Phone size={12} />
                0929 822 369
              </a>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 text-text-muted hover:text-text-primary transition-colors z-10"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-bg/98 backdrop-blur-lg px-8 pt-24 pb-8 xl:hidden"
          >
            <div className="flex flex-col gap-1 pt-8">
              <div className={`mb-6 grid grid-cols-2 gap-2 rounded-full border p-1 ${mode === "academic" ? "border-black/10 bg-white/90" : "border-white/10 bg-white/[0.04]"}`}>
                <button
                  onClick={() => switchMode("business")}
                  className={`inline-flex items-center justify-center gap-2 rounded-full px-3 py-3 font-mono text-[10px] uppercase tracking-[0.1em] transition-all ${
                    mode === "business"
                      ? "bg-gold text-bg"
                      : "text-text-muted"
                  }`}
                  aria-pressed={mode === "business"}
                >
                  <BriefcaseBusiness size={13} />
                  Product
                </button>
                <button
                  onClick={() => switchMode("academic")}
                  className={`inline-flex items-center justify-center gap-2 rounded-full px-3 py-3 font-mono text-[10px] uppercase tracking-[0.1em] transition-all ${
                    mode === "academic"
                      ? "bg-gold text-bg"
                      : "text-text-muted"
                  }`}
                  aria-pressed={mode === "academic"}
                >
                  <GraduationCap size={13} />
                  Academic
                </button>
              </div>
              {navItems.map((item, i) => (
                <motion.button
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.02, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => scrollTo(item.href)}
                  className="text-left font-heading text-2xl font-bold text-text-primary hover:text-gold transition-colors py-4 border-b border-line flex items-center justify-between"
                >
                  {item.label}
                  <span className="font-mono text-[10px] text-text-muted tracking-wider">
                    0{i + 1}
                  </span>
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navItems.length * 0.02 }}
                onClick={() => scrollTo("#contact")}
                className="mt-8 w-full py-3.5 font-mono text-[11px] tracking-wider uppercase border border-gold/20 text-gold rounded-full hover:bg-gold/[0.05] transition-all"
              >
                Contact
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
