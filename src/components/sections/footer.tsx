"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Mail, Heart, ArrowUp } from "lucide-react";
import {
  GitHubIcon as Github,
  LinkedinIcon as Linkedin,
} from "@/components/ui/brand-icons";

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/karanvaidya9027",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/karangvaidya",
    label: "LinkedIn",
  },
  {
    icon: Mail,
    href: "mailto:karangopaljivaidya9027@gmail.com",
    label: "Email",
  },
];

export function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReducedMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer
      ref={ref}
      className="relative bg-gradient-to-br from-primary to-primary-dark text-surface border-t border-secondary/30 py-12 px-6"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col items-center gap-6">
        {/* Staggered Social Icons */}
        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="flex items-center gap-4"
        >
          {socialLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={
                link.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              aria-label={link.label}
              variants={
                prefersReducedMotion
                  ? undefined
                  : {
                      hidden: { opacity: 0, y: 12 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                    }
              }
              whileHover={
                prefersReducedMotion ? undefined : { y: -4, scale: 1.08 }
              }
              whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
              className="w-12 h-12 rounded-xl flex items-center justify-center bg-surface/10 border border-surface/25 text-surface hover:text-accent hover:border-accent hover:bg-surface/15 transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-accent"
            >
              <link.icon size={20} aria-hidden="true" />
            </motion.a>
          ))}
        </motion.div>

        {/* Built With */}
        <p className="text-sm text-surface/90 text-center">
          Built with{" "}
          <span className="text-primary-light font-semibold">Next.js</span>,{" "}
          <span className="text-primary-light font-semibold">TypeScript</span>{" "}
          &amp;{" "}
          <span className="text-primary-light font-semibold">Tailwind CSS</span>
        </p>

        {/* Copyright */}
        <p className="text-xs text-surface/85 flex items-center gap-1.5">
          © {new Date().getFullYear()} Karan Gopal Vaidya. Made with{" "}
          <motion.span
            animate={
              prefersReducedMotion ? undefined : { scale: [1, 1.22, 1] }
            }
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="inline-flex items-center"
          >
            <Heart
              size={12}
              className="text-accent"
              fill="currentColor"
              aria-hidden="true"
            />
          </motion.span>{" "}
          in Nagpur
        </p>

        {/* Back to Top Button */}
        <motion.button
          type="button"
          onClick={scrollToTop}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
          className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface/10 border border-surface/25 text-xs font-medium text-surface hover:text-accent hover:border-accent transition-colors duration-250 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
        >
          <span>Back to top</span>
          <ArrowUp
            size={14}
            className="transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-y-0"
            aria-hidden="true"
          />
        </motion.button>
      </div>
    </footer>
  );
}
