"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { SectionWrapper, SectionHeader } from "@/components/ui/section-wrapper";
import {
  Brain,
  Code2,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Globe,
  Layers,
  Search,
  Server,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/brand-icons";

interface SkillItem {
  name: string;
  icon: React.ElementType;
  floatDuration: number;
  floatOffset: number;
}

const skills: SkillItem[] = [
  {
    name: "Data Structures & Algorithms",
    icon: Cpu,
    floatDuration: 3.6,
    floatOffset: -4,
  },
  {
    name: "Object-Oriented Design (OOD)",
    icon: Layers,
    floatDuration: 4.1,
    floatOffset: -5,
  },
  {
    name: "Database Management Systems (DBMS)",
    icon: Database,
    floatDuration: 3.9,
    floatOffset: -3,
  },
  {
    name: "Operating Systems",
    icon: Terminal,
    floatDuration: 4.4,
    floatOffset: -4,
  },
  { name: "Python", icon: Code2, floatDuration: 3.5, floatOffset: -5 },
  { name: "JavaScript", icon: Code2, floatDuration: 4.2, floatOffset: -4 },
  { name: "Java", icon: Code2, floatDuration: 3.8, floatOffset: -3 },
  { name: "SQL", icon: Database, floatDuration: 4.3, floatOffset: -5 },
  { name: "HTML", icon: Globe, floatDuration: 3.7, floatOffset: -4 },
  { name: "CSS", icon: Sparkles, floatDuration: 4.0, floatOffset: -3 },
  { name: "FastAPI", icon: Zap, floatDuration: 3.4, floatOffset: -5 },
  { name: "Node.js", icon: Server, floatDuration: 4.2, floatOffset: -4 },
  { name: "MySQL", icon: Database, floatDuration: 4.5, floatOffset: -5 },
  { name: "MongoDB", icon: Database, floatDuration: 3.7, floatOffset: -4 },
  {
    name: "FAISS Vector Database",
    icon: Search,
    floatDuration: 4.1,
    floatOffset: -5,
  },
  {
    name: "LLM APIs (OpenAI, Anthropic)",
    icon: Brain,
    floatDuration: 3.8,
    floatOffset: -4,
  },
  {
    name: "Prompt Engineering",
    icon: Sparkles,
    floatDuration: 4.3,
    floatOffset: -3,
  },
  { name: "Next.js", icon: Layers, floatDuration: 3.5, floatOffset: -5 },
  { name: "React.js", icon: Code2, floatDuration: 4.0, floatOffset: -4 },
  { name: "OpenCV", icon: Eye, floatDuration: 4.4, floatOffset: -3 },
  { name: "Git", icon: GitBranch, floatDuration: 3.6, floatOffset: -5 },
  { name: "GitHub", icon: GitHubIcon, floatDuration: 4.2, floatOffset: -4 },
  {
    name: "Command-Line Tools",
    icon: Terminal,
    floatDuration: 3.9,
    floatOffset: -3,
  },
];

export function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current || !spotlightRef.current) return;
    const rect = ref.current.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    spotlightRef.current.style.setProperty("--spot-x", `${xPct}%`);
    spotlightRef.current.style.setProperty("--spot-y", `${yPct}%`);
  };

  return (
    <SectionWrapper id="skills" className="bg-background">
      <SectionHeader
        title="Skills & Technologies"
        subtitle="Core computer science foundations, backend engineering, and AI tooling"
      />

      {/* Interactive Animated Skill Cloud */}
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        initial={
          prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }
        }
        animate={
          isInView
            ? { opacity: 1, y: 0 }
            : prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 24 }
        }
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="group/board relative overflow-hidden rounded-3xl bg-surface/80 backdrop-blur-xs border border-border p-6 sm:p-10 shadow-[0_14px_38px_-14px_rgba(var(--ocean-primary-rgb),0.14)]"
      >
        {/* Cursor-tracked sky spotlight */}
        {!prefersReducedMotion && (
          <div
            ref={spotlightRef}
            aria-hidden="true"
            className="project-spotlight pointer-events-none absolute inset-0 opacity-0 group-hover/board:opacity-100 transition-opacity duration-300"
          />
        )}

        {/* Top gradient accent bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-secondary to-accent opacity-75"
        />

        <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.85, y: 18 }
              }
              animate={
                !isInView
                  ? undefined
                  : prefersReducedMotion
                    ? { opacity: 1 }
                    : {
                      opacity: 1,
                      scale: 1,
                      y: [0, skill.floatOffset, 0],
                    }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.25, delay: index * 0.015 }
                  : {
                    opacity: {
                      duration: 0.35,
                      delay: index * 0.03,
                      ease: [0.22, 1, 0.36, 1],
                    },
                    scale: {
                      type: "spring",
                      stiffness: 320,
                      damping: 22,
                      delay: index * 0.03,
                    },
                    y: {
                      duration: skill.floatDuration,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.35 + (index % 6) * 0.2,
                    },
                  }
              }
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -6, scale: 1.06 }
              }
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              className="group relative overflow-hidden inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-surface border border-border shadow-[0_6px_18px_-8px_rgba(var(--ocean-primary-rgb),0.15)] hover:border-secondary hover:shadow-[0_14px_28px_-8px_rgba(var(--ocean-primary-rgb),0.24)] transition-[border-color,box-shadow] duration-250 cursor-default select-none"
            >
              {/* Subtle shimmer sweep on hover */}
              {!prefersReducedMotion && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-primary-light/70 to-transparent"
                />
              )}

              <span className="relative z-10 w-8 h-8 rounded-full bg-primary-light border border-border flex items-center justify-center flex-shrink-0 group-hover:border-secondary transition-colors duration-200">
                <skill.icon
                  size={16}
                  className="text-primary transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100"
                  aria-hidden="true"
                />
              </span>

              <span className="relative z-10 text-sm sm:text-[15px] font-semibold text-text group-hover:text-primary transition-colors duration-200">
                {skill.name}
              </span>

              <span
                aria-hidden="true"
                className="relative z-10 w-1.5 h-1.5 rounded-full bg-accent opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
