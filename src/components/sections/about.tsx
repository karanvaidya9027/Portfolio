"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { SectionWrapper, SectionHeader } from "@/components/ui/section-wrapper";
import { Briefcase, Rocket, Code2 } from "lucide-react";

interface StatItem {
  label: string;
  value: string;
  target: number;
  suffix: string;
  icon: React.ElementType;
}

const stats: StatItem[] = [
  { label: "Featured Projects", value: "5", target: 5, suffix: "", icon: Rocket },
  {
    label: "Skills & Technologies",
    value: "25+",
    target: 25,
    suffix: "+",
    icon: Code2,
  },
  {
    label: "Virtual Internship",
    value: "10 Wks",
    target: 10,
    suffix: " Wks",
    icon: Briefcase,
  },
];

const highlightTags = [
  "Data Structures & Algorithms",
  "Object-Oriented Design",
  "RAG & FAISS",
  "LLM API Integrations",
];

function CountUpStat({
  target,
  suffix,
  fallback,
  active,
  reducedMotion,
}: {
  target: number;
  suffix: string;
  fallback: string;
  active: boolean;
  reducedMotion: boolean | null;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (reducedMotion || !active) return;

    const controls = animate(0, target, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [active, reducedMotion, target]);

  if (reducedMotion) return <>{fallback}</>;

  return (
    <>
      {active ? display : 0}
      {suffix}
    </>
  );
}

export function About() {
  const ref = useRef(null);
  const statsRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const isStatsInView = useInView(statsRef, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionWrapper id="about" className="bg-surface">
      <SectionHeader
        title="About Me"
        subtitle="Engineering scalable backend systems, full-stack applications, and reliable AI solutions"
      />

      {/* Asymmetric Layout: Wider Left Bio + Sticky Right Highlights Panel */}
      <div
        ref={ref}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
      >
        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="lg:col-span-7 space-y-5"
        >
          <motion.p
            variants={
              prefersReducedMotion
                ? undefined
                : {
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                    },
                  }
            }
            className="text-text text-lg leading-relaxed"
          >
            I&apos;m{" "}
            <span className="text-primary font-semibold">
              Karan Gopal Vaidya
            </span>
            , an Information Technology student at{" "}
            <span className="text-primary font-semibold">
              K. D. K. College of Engineering, Nagpur
            </span>{" "}
            (Class of 2027), with strong expertise in Data Structures,
            Algorithms, and Object-Oriented Design.
          </motion.p>
          <motion.p
            variants={
              prefersReducedMotion
                ? undefined
                : {
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                    },
                  }
            }
            className="text-text/90 leading-relaxed"
          >
            I have hands-on experience developing scalable{" "}
            <span className="text-primary font-semibold">
              backend systems
            </span>{" "}
            and{" "}
            <span className="text-primary font-semibold">
              full-stack web applications
            </span>{" "}
            using Python, JavaScript, FastAPI, Node.js, Next.js, and
            React.js, backed by MySQL and MongoDB.
          </motion.p>
          <motion.p
            variants={
              prefersReducedMotion
                ? undefined
                : {
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                    },
                  }
            }
            className="text-text/90 leading-relaxed"
          >
            My work also spans{" "}
            <span className="text-primary font-semibold">
              AI-driven vector search and retrieval systems
            </span>
            —combining RAG pipelines, FAISS vector databases, LLM API
            integrations (OpenAI, Anthropic), and prompt engineering with
            structured, verifiable engineering practices.
          </motion.p>
        </motion.div>

        {/* Highlight Tags Panel */}
        <motion.aside
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={
            isInView
              ? { opacity: 1, y: 0 }
              : prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 24 }
          }
          transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 lg:sticky lg:top-28"
        >
          <div className="ocean-card p-6 sm:p-7 border-t-4 border-t-accent bg-background/60">
            <motion.div
              initial={prefersReducedMotion ? false : "hidden"}
              animate={isInView ? "visible" : "hidden"}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.08 },
                },
              }}
              className="flex flex-wrap gap-2.5"
            >
              {highlightTags.map((tag) => (
                <motion.span
                  key={tag}
                  variants={
                    prefersReducedMotion
                      ? undefined
                      : {
                          hidden: { opacity: 0, scale: 0.88 },
                          visible: {
                            opacity: 1,
                            scale: 1,
                            transition: {
                              duration: 0.3,
                              ease: [0.22, 1, 0.36, 1],
                            },
                          },
                        }
                  }
                  whileHover={
                    prefersReducedMotion ? undefined : { y: -2, scale: 1.06 }
                  }
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="ocean-tag cursor-default"
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </motion.aside>
      </div>

      {/* Horizontal Stat Cards Row with Count-Up Animations */}
      <motion.div
        ref={statsRef}
        initial={prefersReducedMotion ? false : "hidden"}
        animate={isStatsInView ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.08 },
          },
        }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-12"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={
              prefersReducedMotion
                ? {
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { duration: 0.3 } },
                  }
                : {
                    hidden: { opacity: 0, y: 24 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                    },
                  }
            }
            whileHover={prefersReducedMotion ? undefined : { y: -6 }}
            className="group relative overflow-hidden ocean-card bg-background/65 p-6 text-center"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary to-secondary origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
            />
            <div className="w-11 h-11 mx-auto mb-3 rounded-full bg-primary-light border border-border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0">
              <stat.icon
                size={20}
                className="text-primary"
                aria-hidden="true"
              />
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold font-heading ocean-gradient-text mb-1 tabular-nums">
              <CountUpStat
                target={stat.target}
                suffix={stat.suffix}
                fallback={stat.value}
                active={isStatsInView}
                reducedMotion={prefersReducedMotion}
              />
            </div>
            <div className="text-sm font-medium text-muted-text">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
