"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { SectionWrapper, SectionHeader } from "@/components/ui/section-wrapper";
import { ArrowRight, ArrowUpRight, CheckCircle2, ExternalLink, X } from "lucide-react";
import Image from "next/image";

/* ─────────────────────────── Types ────────────────────────────── */
interface Project {
  title: string;
  badge: string;
  description: string;
  highlights: string[];
  image: string;
  tech: string[];
  liveLink?: string;
  freelance?: boolean;
  /** Use object-contain instead of object-cover (illustration images) */
  contain?: boolean;
}

/* ─────────────────────────── Data ─────────────────────────────── */
const featuredProject: Project = {
  title: "HalluciGuard — AI Hallucination Detection & Prevention System",
  badge: "Ongoing Major Project",
  description:
    "Developing an AI-powered hallucination detection and prevention framework for generating reliable and evidence-backed responses.",
  highlights: [
    "Implementing a Retrieval-Augmented Generation (RAG) pipeline to retrieve relevant information before response generation.",
    "Using FAISS vector database for efficient semantic document retrieval and context matching.",
  ],
  image: "/projects/halluciguard.png",
  tech: ["Next.js", "Python", "FastAPI", "RAG", "FAISS", "LLM", "MongoDB"],
};

const gridProjects: Project[] = [
  {
    title: "Saaj Jewels — Full Stack E-Commerce Web Application",
    badge: "Full Stack E-Commerce",
    description:
      "Full-stack e-commerce web application built for jewelry product browsing, customer interaction, and online product management.",
    highlights: [
      "Built responsive and interactive frontend components using Next.js.",
      "Developed backend services and APIs using Python and FastAPI.",
    ],
    image: "/projects/saaj-jewels.jpg",
    tech: ["Next.js", "Python", "FastAPI", "MongoDB", "REST APIs"],
    liveLink: "https://saajjewel.in",
    freelance: true,
  },
  {
    title: "Dry Cleaners Web Application",
    badge: "Full Stack Web App",
    description:
      "Full-stack web application for online laundry booking, order tracking, and delivery management.",
    highlights: [
      "Built responsive frontend interfaces using Next.js and integrated Python FastAPI backend services through REST APIs.",
      "Implemented QR/RFID tracking, hygiene scoring, and AI-based cloth verification.",
    ],
    image: "/projects/dry-cleaners.jpg",
    tech: ["Next.js", "Python", "FastAPI", "MongoDB", "MySQL", "REST APIs"],
  },
  {
    title: "AI-Powered Smart Attendance System",
    badge: "AI & Computer Vision",
    description:
      "Full-stack attendance management system featuring automated face-recognition-based attendance tracking.",
    highlights: [
      "Built web interfaces using Next.js and backend REST APIs using Python and FastAPI.",
      "Integrated MongoDB for storing user and attendance information with InsightFace and FAISS.",
    ],
    image: "/projects/face-recognition.jpg",
    tech: ["Next.js", "Python", "FastAPI", "MongoDB", "InsightFace", "FAISS"],
    contain: true,
  },
  {
    title: "Pulse of Profit — Financial Publication & CMS Platform",
    badge: "Freelance · Live",
    description:
      "Full-stack financial publication and CMS supporting rich multi-block bulletins, reader engagement tracking, and user profiles.",
    highlights: [
      "Secured the platform with JWT/bcrypt authentication, IP rate limiting, input/query sanitization, and server-side middleware/proxy protection for admin workflows.",
      "Integrated Cloudflare R2 media storage and built rich multi-block bulletin editor with reader engagement and user profile features.",
    ],
    image: "/projects/pulse-of-profit.jpg",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "MongoDB", "Cloudflare R2"],
    liveLink: "https://pulse-of-profit.vercel.app",
    freelance: true,
  },
];

/* ─────────────────────── Animation variants ───────────────────── */
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay },
  },
});

const fadeUpReduced = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
};

const chipVariants: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.05, duration: 0.25, ease: "easeOut" as const },
  }),
};

/* ──────────────────── BadgePill helper ────────────────────────── */
function BadgePill({
  children,
  variant = "accent",
  pulse = false,
}: {
  children: React.ReactNode;
  variant?: "accent" | "freelance" | "live";
  pulse?: boolean;
}) {
  const cls =
    variant === "freelance"
      ? "bg-accent/15 text-accent border border-accent/30"
      : variant === "live"
        ? "bg-primary text-surface"
        : "bg-accent text-text";

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap ${cls}`}
    >
      {pulse && (
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-1.5 h-1.5 rounded-full bg-current"
        />
      )}
      {children}
    </span>
  );
}

/* ──────────────────── Standard ProjectCard ─────────────────────── */
function ProjectCard({
  project,
  delay,
  onView,
  reducedMotion,
}: {
  project: Project;
  delay: number;
  onView: (p: Project) => void;
  reducedMotion: boolean | null;
}) {
  return (
    <motion.div
      variants={reducedMotion ? fadeUpReduced : fadeUp(delay)}
      className="h-full"
    >
      <motion.article
        whileHover={reducedMotion ? undefined : { y: -6 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="
          group flex flex-col h-full
          bg-surface rounded-xl border border-border
          shadow-[0_4px_20px_-8px_rgba(3,105,161,0.12)]
          hover:shadow-[0_10px_30px_-8px_rgba(3,105,161,0.2)]
          hover:border-secondary
          transition-shadow transition-colors duration-300
          overflow-hidden
        "
      >
        {/* ── a) Image frame ── */}
        <div
          onClick={() => onView(project)}
          className="relative mx-3 mt-3 aspect-[16/9] rounded-lg overflow-hidden border border-border bg-primary-light cursor-pointer flex-shrink-0"
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            className={`transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100 ${
              project.contain
                ? "object-contain p-2"
                : "object-cover object-top"
            }`}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
          />
          {/* Hover overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-primary-dark/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
          {/* Quick-view pill */}
          <div className="absolute bottom-2.5 right-2.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface/95 text-primary text-xs font-semibold border border-border shadow-sm">
              View details <ArrowUpRight size={12} aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Body: flex-col to push footer down */}
        <div className="flex flex-col flex-1 px-4 pt-3 pb-4 gap-2">
          {/* ── b) Badge row (fixed height) ── */}
          <div className="flex flex-wrap items-center gap-1.5 min-h-[1.5rem]">
            <BadgePill>{project.badge}</BadgePill>
            {project.freelance && (
              <BadgePill variant="freelance">✦ Freelance</BadgePill>
            )}
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full bg-primary text-surface hover:bg-primary-dark transition-colors duration-200"
              >
                Live <ExternalLink size={9} aria-hidden="true" />
              </a>
            )}
          </div>

          {/* ── c) Title ── */}
          <div>
            <h3 className="text-base font-bold font-heading text-primary leading-snug line-clamp-2 min-h-[2.75rem]">
              {project.title}
            </h3>
            <div
              aria-hidden="true"
              className="mt-1.5 h-0.5 w-8 rounded-full bg-accent group-hover:w-14 transition-all duration-300"
            />
          </div>

          {/* ── d) Description ── */}
          <p className="text-xs text-muted-text leading-relaxed line-clamp-2 min-h-[2.5rem]">
            {project.description}
          </p>

          {/* ── e) Highlights (flex-1 pushes footer down) ── */}
          <ul className="flex-1 space-y-1.5">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-1.5 text-xs text-text/80 leading-relaxed"
              >
                <CheckCircle2
                  size={13}
                  className="text-primary flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* ── f+g) Footer ── */}
          <div className="mt-auto pt-3 border-t border-border space-y-2">
            {/* Tech chips */}
            <div className="flex flex-wrap gap-1 min-h-[2rem]">
              {project.tech.map((t, i) => (
                <motion.span
                  key={t}
                  custom={i}
                  variants={chipVariants}
                  whileHover={
                    reducedMotion
                      ? undefined
                      : { backgroundColor: "var(--color-primary)", color: "#fff", y: -2 }
                  }
                  className="text-xs px-2 py-0.5 rounded-full bg-primary-light text-primary font-medium cursor-default transition-colors duration-200"
                >
                  {t}
                </motion.span>
              ))}
            </div>
            {/* View details button */}
            <button
              type="button"
              onClick={() => onView(project)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-light hover:bg-primary text-primary hover:text-surface text-xs font-semibold border border-border hover:border-primary transition-all duration-250 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary group/btn"
            >
              <span>View details</span>
              <ArrowRight
                size={12}
                className="transition-transform duration-250 group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

/* ──────────────────── Main Projects section ───────────────────── */
export function Projects() {
  const ref = useRef(null);
  const featuredRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const isFeaturedInView = useInView(featuredRef, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  /* Lock body scroll when modal is open */
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  const openModal = (p: Project) => setSelectedProject(p);

  return (
    <SectionWrapper id="projects" className="bg-surface">
      <SectionHeader
        title="Featured Projects"
        subtitle="Full-stack web applications, scalable REST APIs, and AI-driven vector search systems"
      />

      <div className="space-y-8">
        {/* ════════════════ Featured Card (HalluciGuard) ════════════════ */}
        <motion.article
          ref={featuredRef}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 32 }}
          animate={
            isFeaturedInView
              ? { opacity: 1, y: 0 }
              : prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 32 }
          }
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="
            group bg-background/60 rounded-2xl border border-border
            shadow-[0_8px_30px_-10px_rgba(3,105,161,0.12)]
            hover:shadow-[0_20px_50px_-10px_rgba(3,105,161,0.2)]
            hover:border-secondary transition-shadow transition-colors duration-300
            overflow-hidden
          "
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-0 items-stretch">
            {/* Left: Image */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -40 }}
              animate={
                isFeaturedInView
                  ? { opacity: 1, x: 0 }
                  : prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: -40 }
              }
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
              className="relative p-4 lg:p-6 flex items-stretch"
            >
              {/* Mobile: 16/10 aspect; Desktop: fills column height */}
              <div
                onClick={() => openModal(featuredProject)}
                className="
                  relative w-full rounded-xl overflow-hidden border border-border
                  bg-primary-light cursor-pointer
                  aspect-[16/10] lg:aspect-auto lg:min-h-[320px]
                "
              >
                <Image
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  fill
                  className="object-cover object-left-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  priority
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-primary-dark/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                {/* Quick-view pill */}
                <div className="absolute bottom-3 right-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface/95 text-primary text-xs font-semibold border border-border shadow-sm">
                    View details <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right: Content */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 40 }}
              animate={
                isFeaturedInView
                  ? { opacity: 1, x: 0 }
                  : prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: 40 }
              }
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="flex flex-col justify-center p-5 lg:p-6 gap-3"
            >
              {/* Badge row */}
              <div className="flex flex-wrap items-center gap-2">
                <BadgePill pulse>Ongoing Major Project</BadgePill>
              </div>

              {/* Title */}
              <div>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-primary leading-snug">
                  {featuredProject.title}
                </h3>
                <div
                  aria-hidden="true"
                  className="mt-2 h-0.5 w-10 rounded-full bg-accent group-hover:w-16 transition-all duration-300"
                />
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-text/90 leading-relaxed">
                {featuredProject.description}
              </p>

              {/* Highlights */}
              <ul className="space-y-2.5">
                {featuredProject.highlights.map((item, idx) => (
                  <motion.li
                    key={item}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                    animate={isFeaturedInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + idx * 0.08, duration: 0.35 }}
                    className="flex items-start gap-2.5 text-sm text-text/85 leading-relaxed"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-primary flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>

              {/* Footer */}
              <div className="pt-4 border-t border-border space-y-3">
                <div className="flex flex-wrap gap-2">
                  {featuredProject.tech.map((t, i) => (
                    <motion.span
                      key={t}
                      custom={i}
                      variants={chipVariants}
                      whileHover={
                        prefersReducedMotion
                          ? undefined
                          : { backgroundColor: "var(--color-primary)", color: "#fff", y: -2 }
                      }
                      className="ocean-tag text-xs cursor-default transition-colors duration-200"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => openModal(featuredProject)}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary-light hover:bg-primary text-primary hover:text-surface text-sm font-semibold border border-border hover:border-primary transition-all duration-250 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary group/btn"
                >
                  <span>View details</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-250 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.div>
          </div>
        </motion.article>

        {/* ════════════════ 2×2 Grid ════════════════ */}
        <motion.div
          ref={ref}
          initial={prefersReducedMotion ? false : "hidden"}
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch"
        >
          {gridProjects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              delay={i * 0.1}
              onView={openModal}
              reducedMotion={prefersReducedMotion}
            />
          ))}
        </motion.div>
      </div>

      {/* ════════════════ Quick-View Modal ════════════════ */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] bg-text/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 24, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 16, scale: 0.96 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface border border-border rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl max-h-[88vh] flex flex-col my-auto"
            >
              {/* Modal image */}
              <div className="relative w-full aspect-[16/10] bg-primary-light flex-shrink-0">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className={selectedProject.contain ? "object-contain p-4" : "object-cover object-top"}
                  sizes="(max-width: 768px) 100vw, 672px"
                />
                {/* Close button */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-surface/95 border border-border text-primary flex items-center justify-center cursor-pointer hover:bg-primary-light hover:rotate-90 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-primary z-10"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Modal content */}
              <div className="overflow-y-auto flex-1 p-6 sm:p-8 space-y-4">
                {/* Badge row */}
                <div className="flex flex-wrap gap-2">
                  <BadgePill>{selectedProject.badge}</BadgePill>
                  {selectedProject.freelance && (
                    <BadgePill variant="freelance">✦ Freelance</BadgePill>
                  )}
                </div>

                <h3 className="text-2xl font-bold font-heading text-primary">
                  {selectedProject.title}
                </h3>
                <p className="text-text/90 leading-relaxed">
                  {selectedProject.description}
                </p>

                <ul className="space-y-2">
                  {selectedProject.highlights.map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + idx * 0.06, duration: 0.25 }}
                      className="flex items-start gap-2.5 text-sm text-text/85 leading-relaxed"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-primary flex-shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Tech chips */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-border">
                  {selectedProject.tech.map((t) => (
                    <span key={t} className="ocean-tag text-xs">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Live site CTA */}
                {selectedProject.liveLink && (
                  <a
                    href={selectedProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary text-surface text-sm font-semibold hover:bg-primary-dark transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
