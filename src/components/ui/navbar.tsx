"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const manualTargetRef = useRef<{ id: string; until: number } | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 24);

    const manual = manualTargetRef.current;
    if (manual && Date.now() < manual.until) {
      return;
    }

    const scrollPos = window.scrollY + 140;

    for (let i = navLinks.length - 1; i >= 0; i--) {
      const section = document.getElementById(navLinks[i].id);
      if (!section) continue;
      const top = section.getBoundingClientRect().top + window.scrollY;
      if (top <= scrollPos) {
        setActiveSection(navLinks[i].id);
        break;
      }
    }
  }, []);

  useEffect(() => {
    const rafId = requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  useEffect(() => {
    if (!isMobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileOpen]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      manualTargetRef.current = { id, until: Date.now() + 700 };
      setActiveSection(id);
      el.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
      setIsMobileOpen(false);
    }
  };

  return (
    <motion.header
      initial={prefersReducedMotion ? { opacity: 0 } : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 nav-ocean ${
        isScrolled ? "shadow-md bg-surface/90" : ""
      }`}
    >
      {/* Gradient Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-primary to-secondary origin-left"
        style={{
          scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress,
        }}
      />

      <nav
        aria-label="Primary navigation"
        className={`max-w-[1200px] mx-auto px-6 flex items-center justify-between transition-all duration-300 ${isScrolled ? "py-3" : "py-4"
          }`}
      >
        {/* Logo */}
        <motion.button
          onClick={() => scrollTo("hero")}
          className="text-2xl font-extrabold font-heading text-primary cursor-pointer bg-transparent border-none tracking-tight focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4 rounded-md"
          whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
        >
          KGV
        </motion.button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1.5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-lg cursor-pointer bg-transparent border-none focus-visible:outline-2 focus-visible:outline-primary ${
                  isActive
                    ? "text-primary font-semibold"
                    : "text-muted-text hover:text-primary"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    className="absolute left-3 right-3 bottom-0.5 h-[2.5px] rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMobileOpen((prev) => !prev)}
          aria-label={
            isMobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMobileOpen}
          className="md:hidden p-2 text-primary bg-transparent border border-border rounded-lg cursor-pointer hover:bg-primary-light transition-colors focus-visible:outline-2 focus-visible:outline-primary"
        >
          {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Slide-In Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMobileOpen(false)}
              className="md:hidden fixed inset-0 top-[63px] bg-text/30 backdrop-blur-xs z-40"
            />
            <motion.div
              role="dialog"
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden fixed top-[63px] right-0 bottom-0 w-72 max-w-[82vw] bg-surface border-l border-border shadow-2xl z-50 p-6 flex flex-col gap-2"
            >
              {navLinks.map((link, index) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.button
                    key={link.id}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: 16 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.22 }}
                    onClick={() => scrollTo(link.id)}
                    className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors bg-transparent border-none cursor-pointer flex items-center justify-between focus-visible:outline-2 focus-visible:outline-primary ${
                      isActive
                        ? "text-primary font-semibold bg-primary-light border-l-4 border-accent"
                        : "text-text hover:bg-background"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                    )}
                  </motion.button>
                );
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
