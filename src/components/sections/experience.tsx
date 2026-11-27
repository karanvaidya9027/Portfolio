"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { SectionHeader } from "@/components/ui/section-wrapper";
import { Briefcase, Clock, CheckCircle2 } from "lucide-react";

interface ExperienceItem {
  role: string;
  type: string;
  duration: string;
  summary: string;
  highlights: string[];
  tech: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: "Software Development Intern",
    type: "Virtual Internship",
    duration: "10-Week Full Stack Development Internship",
    summary:
      "Completed a 10-week Full Stack Development internship with hands-on experience in Python, web development, databases, and REST APIs.",
    highlights: [
      "Worked on backend development, database operations, API integration, and web application development.",
      "Applied structured programming and debugging practices to build functional, database-driven applications.",
    ],
    tech: [
      "Python",
      "Full Stack Development",
      "REST APIs",
      "Databases",
      "API Integration",
      "Debugging",
    ],
  },
];

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" ref={ref} className="scroll-mt-24 px-6 py-16 md:py-20">
      <SectionHeader
        align="left"
        title="Professional Experience"
        subtitle="Hands-on experience developing backend services, REST APIs, and database-driven web applications"
      />

      <div className="relative">
        {/* Animated Vertical Sky-Blue Timeline Line */}
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
          animate={
            prefersReducedMotion || isInView ? { scaleY: 1 } : { scaleY: 0 }
          }
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-3.5 top-2 bottom-2 w-0.5 bg-secondary rounded-full origin-top"
        />

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.role}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: 24, y: 18 }
              }
              animate={
                isInView
                  ? { opacity: 1, x: 0, y: 0 }
                  : prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: 24, y: 18 }
              }
              transition={{
                delay: i * 0.1,
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative pl-11"
            >
              {/* Pulsing Outer Halo on Timeline Gold Dot */}
              {!prefersReducedMotion && isInView && (
                <motion.div
                  aria-hidden="true"
                  animate={{ scale: [1, 1.75, 1], opacity: [0.45, 0, 0.45] }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute left-[5px] top-7 w-5 h-5 rounded-full bg-accent z-0"
                />
              )}

              {/* Timeline Gold Dot Pop-in */}
              <motion.div
                aria-hidden="true"
                initial={
                  prefersReducedMotion ? { scale: 1 } : { scale: 0, opacity: 0 }
                }
                animate={
                  prefersReducedMotion || isInView
                    ? { scale: 1, opacity: 1 }
                    : { scale: 0, opacity: 0 }
                }
                transition={{
                  type: "spring",
                  stiffness: 360,
                  damping: 22,
                  delay: 0.18 + i * 0.1,
                }}
                className="absolute left-[5px] top-7 w-5 h-5 rounded-full bg-accent border-[3px] border-surface shadow-sm z-10"
              />

              {/* Experience Card */}
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden ocean-card p-6 sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-secondary to-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                />

                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary-light border border-border flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6 motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0">
                    <Briefcase
                      size={22}
                      className="text-primary"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-accent text-text">
                        {exp.type}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs font-medium text-muted-text">
                        <Clock
                          size={13}
                          className="text-primary"
                          aria-hidden="true"
                        />
                        {exp.duration}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-primary">
                      {exp.role}
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-text leading-relaxed mb-4">
                  {exp.summary}
                </p>

                <ul className="space-y-2.5 mb-5">
                  {exp.highlights.map((point, idx) => (
                    <motion.li
                      key={point}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, x: -10 }
                      }
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.2 + idx * 0.08, duration: 0.3 }}
                      className="flex items-start gap-2.5 text-sm text-text/90 leading-relaxed"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-primary flex-shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-border">
                  {exp.tech.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={
                        prefersReducedMotion
                          ? undefined
                          : { y: -2, scale: 1.06 }
                      }
                      whileTap={
                        prefersReducedMotion ? undefined : { scale: 0.96 }
                      }
                      className="ocean-tag text-xs cursor-default"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
