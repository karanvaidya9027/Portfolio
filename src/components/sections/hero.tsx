"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";

const floatingBadges = [
  {
    label: "Python",
    position: "-top-2 -left-3 sm:-left-6",
    duration: 3.4,
    offset: -8,
  },
  {
    label: "FastAPI",
    position: "top-6 -right-3 sm:-right-7",
    duration: 4.1,
    offset: -10,
  },
  {
    label: "Next.js",
    position: "bottom-8 -left-4 sm:-left-8",
    duration: 3.8,
    offset: -7,
  },
  {
    label: "FAISS",
    position: "-bottom-2 -right-2 sm:-right-5",
    duration: 4.5,
    offset: -9,
  },
];

const heroContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitBoxRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const blobSlowY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const blobFastY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);
  const tiltX = useSpring(tiltXRaw, { stiffness: 200, damping: 20 });
  const tiltY = useSpring(tiltYRaw, { stiffness: 200, damping: 20 });

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !portraitBoxRef.current) return;
    const rect = portraitBoxRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    tiltXRaw.set(ny * -7);
    tiltYRaw.set(nx * 7);
  };

  const handlePortraitLeave = () => {
    tiltXRaw.set(0);
    tiltYRaw.set(0);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[calc(100vh-68px)] bg-background flex items-center justify-center overflow-hidden"
    >
      {/* Soft Blurred Sky/Blue Background Blobs with Subtle Parallax */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: blobSlowY }}
        animate={prefersReducedMotion ? undefined : { scale: [1, 1.06, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-secondary/18 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: blobFastY }}
        animate={prefersReducedMotion ? undefined : { scale: [1, 1.05, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-24 -left-24 w-[380px] h-[380px] rounded-full bg-primary-light/85 blur-3xl"
      />

      <div className="relative z-10 max-w-[1200px] w-full mx-auto px-6 py-16 md:py-24 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        {/* Left: Staggered Text Content */}
        <motion.div
          className="flex-1 text-center lg:text-left"
          variants={heroContainerVariants}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="visible"
        >
          <motion.div
            variants={prefersReducedMotion ? undefined : heroItemVariants}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-text text-xs font-bold tracking-widest uppercase mb-6 shadow-xs"
          >
            <motion.span
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: [1, 1.35, 1], opacity: [0.75, 1, 0.75] }
              }
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 rounded-full bg-text"
            />
            Welcome to my portfolio
          </motion.div>

          <motion.h1
            variants={prefersReducedMotion ? undefined : heroItemVariants}
            className="font-heading text-[clamp(2.25rem,4.6vw,4rem)] font-extrabold leading-[1.12] mb-5 text-primary tracking-tight"
          >
            <span>Hi, I&apos;m</span>
            <br />
            <span className="ocean-gradient-text">Karan Gopal Vaidya</span>
          </motion.h1>

          <motion.div
            variants={prefersReducedMotion ? undefined : heroItemVariants}
            className="text-[clamp(1.25rem,2.3vw,1.75rem)] font-heading font-semibold text-primary mb-6 min-h-[38px] sm:min-h-[44px]"
          >
            <span className="inline-block border-b-2 border-secondary pb-1">
              <TypeAnimation
                sequence={[
                  "Full Stack Developer",
                  2000,
                  "Backend & API Architect",
                  2000,
                  "AI & RAG Systems Builder",
                  2000,
                  "Problem Solver",
                  2000,
                ]}
                speed={50}
                repeat={Infinity}
                cursor={true}
                style={{ display: "inline-block" }}
              />
            </span>
          </motion.div>

          <motion.p
            variants={prefersReducedMotion ? undefined : heroItemVariants}
            className="text-text/90 text-base sm:text-lg max-w-xl mb-8 mx-auto lg:mx-0 leading-relaxed"
          >
            Information Technology student developing scalable backend systems
            and AI-driven vector search applications with structured, verifiable
            engineering practices.
          </motion.p>

          <motion.div
            variants={prefersReducedMotion ? undefined : heroItemVariants}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8"
          >
            <motion.button
              onClick={() => scrollTo("projects")}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="btn-primary group inline-flex items-center gap-2"
            >
              <span>View Projects</span>
              <ArrowRight
                size={17}
                className="transition-transform duration-250 group-hover:translate-x-1.5 motion-reduce:group-hover:translate-x-0"
                aria-hidden="true"
              />
            </motion.button>
          </motion.div>

          {/* Stats Strip Underneath */}
          <motion.div
            variants={prefersReducedMotion ? undefined : heroItemVariants}
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 px-4 py-2.5 rounded-2xl bg-surface border border-border text-xs sm:text-sm font-medium text-text shadow-xs hover:border-secondary transition-colors duration-250"
          >
            <span>
              <strong className="font-heading text-primary text-sm sm:text-base">
                5
              </strong>{" "}
              Projects
            </span>
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-accent"
            />
            <span>
              <strong className="font-heading text-primary text-sm sm:text-base">
                25+
              </strong>{" "}
              Skills
            </span>
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-accent"
            />
            <span>
              <strong className="font-heading text-primary text-sm sm:text-base">
                10 Wks
              </strong>{" "}
              Internship
            </span>
          </motion.div>
        </motion.div>

        {/* Right: Organic Portrait Frame + Sky-Blue Gradient Offset Shape + Floating Badges */}
        <motion.div
          className="flex-shrink-0"
          style={{ perspective: 900 }}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 24, scale: 0.96 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            ref={portraitBoxRef}
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            style={
              prefersReducedMotion
                ? undefined
                : {
                    y: portraitY,
                    rotateX: tiltX,
                    rotateY: tiltY,
                    transformStyle: "preserve-3d",
                  }
            }
            className="relative p-4 sm:p-6"
          >
            {/* Offset Sky-Blue Gradient Shapes */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { rotate: [0, 3, 0, -2, 0], scale: [1, 1.02, 1] }
              }
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-3 translate-x-3.5 -translate-y-3.5 rounded-[38%_62%_56%_44%/44%_38%_62%_56%] bg-gradient-to-br from-primary/25 via-secondary/45 to-primary-light border border-border"
            />
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { rotate: [0, -3, 0, 2, 0], scale: [1, 1.02, 1] }
              }
              transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-3 -translate-x-3.5 translate-y-3.5 rounded-[54%_46%_42%_58%/58%_48%_52%_42%] bg-primary-light border border-border/70"
            />

            {/* Organic Rounded Frame */}
            <div className="relative w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-[44%_56%_52%_48%/48%_44%_56%_52%] overflow-hidden border-4 border-surface shadow-xl bg-primary-light">
              <Image
                src="/profile.jpeg"
                alt="Karan Gopal Vaidya"
                fill
                className="object-cover"
                preload
                sizes="(max-width: 640px) 240px, (max-width: 1024px) 288px, 320px"
              />
            </div>

            {/* Floating Tech Badges */}
            {floatingBadges.map((badge, index) => (
              <motion.span
                key={badge.label}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.85 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        scale: 1,
                        y: [0, badge.offset, 0],
                      }
                }
                whileHover={
                  prefersReducedMotion ? undefined : { scale: 1.12 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.3, delay: 0.2 + index * 0.08 }
                    : {
                        opacity: { duration: 0.4, delay: 0.45 + index * 0.08 },
                        scale: { duration: 0.4, delay: 0.45 + index * 0.08 },
                        y: {
                          duration: badge.duration,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.25,
                        },
                      }
                }
                className={`absolute ${badge.position} z-20 px-3.5 py-1.5 rounded-full bg-surface/95 backdrop-blur-xs border border-border hover:border-secondary text-primary text-xs font-semibold shadow-md select-none cursor-default transition-colors duration-200`}
              >
                {badge.label}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bouncing Scroll Indicator */}
      <motion.div
        className="hidden sm:block absolute bottom-5 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.4 }}
      >
        <button
          onClick={() => scrollTo("about")}
          className="flex flex-col items-center gap-1.5 text-muted-text hover:text-primary transition-colors duration-200 bg-transparent border-none cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded-lg px-3 py-1"
        >
          <span className="text-xs font-medium tracking-widest uppercase">
            Scroll Down
          </span>
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={18} aria-hidden="true" />
          </motion.div>
        </button>
      </motion.div>
    </section>
  );
}
