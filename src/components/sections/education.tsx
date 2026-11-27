"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { SectionHeader } from "@/components/ui/section-wrapper";
import { GraduationCap, MapPin, Calendar, BookOpen } from "lucide-react";

const coursework = [
  "Data Structures & Algorithms",
  "Object-Oriented Design (OOD)",
  "Database Management Systems (DBMS)",
  "Operating Systems",
];

export function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" ref={ref} className="scroll-mt-24 px-6 py-16 md:py-20">
      <SectionHeader
        align="left"
        title="Education"
        subtitle="Academic foundation powering my engineering journey"
      />

      {/* B.Tech Card */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28 }}
        animate={
          isInView
            ? { opacity: 1, y: 0 }
            : prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 28 }
        }
        whileHover={prefersReducedMotion ? undefined : { y: -6 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="group relative overflow-hidden ocean-card border-l-4 border-l-primary p-6 sm:p-7"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-secondary to-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
        />

        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 rounded-full bg-primary-light border border-border flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6 motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0">
            <GraduationCap size={24} className="text-primary" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-primary mb-1">
              K. D. K. College of Engineering
            </h3>
            <p className="text-text font-semibold text-base">
              B.Tech. — Information Technology
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-4 text-xs sm:text-sm text-muted-text">
          <span className="flex items-center gap-1.5">
            <MapPin size={14} className="text-primary" aria-hidden="true" />
            Nagpur, Maharashtra
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar size={14} className="text-primary" aria-hidden="true" />
            Expected 2027
          </span>
        </div>

        <p className="text-sm sm:text-base text-text/90 leading-relaxed mb-5">
          Pursuing a Bachelor of Technology in Information Technology with
          strong focus on core computer science fundamentals, backend
          development, database systems, and AI-driven software development.
        </p>

        {/* Coursework Chips */}
        <div className="pt-3 border-t border-border">
          <h4 className="text-xs sm:text-sm font-semibold text-primary mb-3 flex items-center gap-2">
            <BookOpen size={14} className="text-primary" aria-hidden="true" />
            Core Computer Science Coursework
          </h4>
          <motion.div
            initial={prefersReducedMotion ? false : "hidden"}
            animate={isInView ? "visible" : "hidden"}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.06, delayChildren: 0.15 },
              },
            }}
            className="flex flex-wrap gap-2"
          >
            {coursework.map((course) => (
              <motion.span
                key={course}
                variants={
                  prefersReducedMotion
                    ? undefined
                    : {
                        hidden: { opacity: 0, scale: 0.88, y: 6 },
                        visible: {
                          opacity: 1,
                          scale: 1,
                          y: 0,
                          transition: {
                            type: "spring",
                            stiffness: 320,
                            damping: 24,
                          },
                        },
                      }
                }
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.06 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                className="ocean-tag text-xs cursor-default"
              >
                {course}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
