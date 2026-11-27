"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { SectionWrapper, SectionHeader } from "@/components/ui/section-wrapper";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { GitHubIcon, LinkedinIcon } from "@/components/ui/brand-icons";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "karangopaljivaidya9027@gmail.com",
    href: "mailto:karangopaljivaidya9027@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8459226536",
    href: "tel:+918459226536",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/karangvaidya",
    href: "https://www.linkedin.com/in/karangvaidya",
  },
  {
    icon: GitHubIcon,
    label: "GitHub",
    value: "github.com/karanvaidya9027",
    href: "https://github.com/karanvaidya9027",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Nagpur, Maharashtra",
    href: null,
  },
];

interface FloatingFieldProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (val: string) => void;
  multiline?: boolean;
}

function FloatingField({
  id,
  label,
  type = "text",
  value,
  onChange,
  multiline = false,
}: FloatingFieldProps) {
  const [focused, setFocused] = useState(false);
  const isFloating = focused || value.length > 0;

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-4 transition-all duration-200 ease-out origin-left ${
          isFloating
            ? "top-2 text-[11px] font-semibold text-primary tracking-wide scale-95"
            : multiline
              ? "top-4 text-sm text-muted-text scale-100"
              : "top-1/2 -translate-y-1/2 text-sm text-muted-text scale-100"
        }`}
      >
        {label}
      </label>

      {multiline ? (
        <textarea
          id={id}
          required
          rows={5}
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 pt-6 pb-3 rounded-xl bg-background/50 border border-border text-text focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all duration-200 resize-none"
        />
      ) : (
        <input
          id={id}
          type={type}
          required
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 pt-6 pb-2.5 rounded-xl bg-background/50 border border-border text-text focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all duration-200"
        />
      )}
    </div>
  );
}

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();
  const [formState, setFormState] = useState<"idle" | "sending" | "sent">(
    "idle"
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");

    setTimeout(() => {
      const mailtoLink = `mailto:karangopaljivaidya9027@gmail.com?subject=${encodeURIComponent(
        formData.subject
      )}&body=${encodeURIComponent(
        `From: ${formData.name} (${formData.email})\n\n${formData.message}`
      )}`;
      window.open(mailtoLink, "_blank");
      setFormState("sent");
      setTimeout(() => {
        setFormState("idle");
        setFormData({ name: "", email: "", subject: "", message: "" });
      }, 3000);
    }, 1000);
  };

  return (
    <SectionWrapper id="contact" className="bg-surface">
      <SectionHeader
        title="Get In Touch"
        subtitle="Have a project in mind or want to collaborate? Let's connect!"
      />

      {/* Large Split Card */}
      <motion.div
        ref={ref}
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
        animate={
          isInView
            ? { opacity: 1, y: 0 }
            : prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 30 }
        }
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl overflow-hidden border border-border shadow-[0_14px_38px_-12px_rgba(var(--ocean-primary-rgb),0.18)] grid grid-cols-1 lg:grid-cols-12 bg-surface"
      >
        {/* Left: Primary / Deep Blue Gradient Panel */}
        <div className="relative overflow-hidden lg:col-span-5 bg-gradient-to-br from-primary to-primary-dark text-surface p-7 sm:p-10 flex flex-col justify-between gap-8">
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.12, 1], opacity: [0.16, 0.25, 0.16] }
            }
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-secondary blur-3xl opacity-20"
          />

          <div className="relative z-10 space-y-6">
            <p className="text-surface/95 leading-relaxed text-base sm:text-lg">
              I&apos;m always open to discussing new projects, creative ideas,
              or opportunities to be part of something amazing. Feel free to
              reach out!
            </p>

            <motion.div
              initial={prefersReducedMotion ? false : "hidden"}
              animate={isInView ? "visible" : "hidden"}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08 } },
              }}
              className="space-y-3"
            >
              {contactInfo.map((info, index) => {
                const isGoldIcon = index % 2 === 0;
                const content = (
                  <>
                    <div className="w-10 h-10 rounded-xl bg-surface/12 border border-surface/20 flex items-center justify-center flex-shrink-0 group-hover:border-accent group-hover:scale-105 transition-all duration-200">
                      <info.icon
                        size={18}
                        className={
                          isGoldIcon ? "text-accent" : "text-secondary"
                        }
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-primary-light uppercase tracking-wider">
                        {info.label}
                      </p>
                      <p className="text-sm font-medium text-surface truncate">
                        {info.value}
                      </p>
                    </div>
                  </>
                );

                return info.href ? (
                  <motion.a
                    key={info.label}
                    variants={
                      prefersReducedMotion
                        ? undefined
                        : {
                            hidden: { opacity: 0, x: -16 },
                            visible: {
                              opacity: 1,
                              x: 0,
                              transition: {
                                duration: 0.35,
                                ease: [0.22, 1, 0.36, 1],
                              },
                            },
                          }
                    }
                    whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                    href={info.href}
                    target={info.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      info.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex items-center gap-3.5 p-3 rounded-xl bg-surface/10 border border-surface/15 hover:border-accent/80 transition-colors duration-200 no-underline focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    {content}
                  </motion.a>
                ) : (
                  <motion.div
                    key={info.label}
                    variants={
                      prefersReducedMotion
                        ? undefined
                        : {
                            hidden: { opacity: 0, x: -16 },
                            visible: {
                              opacity: 1,
                              x: 0,
                              transition: {
                                duration: 0.35,
                                ease: [0.22, 1, 0.36, 1],
                              },
                            },
                          }
                    }
                    className="flex items-center gap-3.5 p-3 rounded-xl bg-surface/10 border border-surface/15"
                  >
                    {content}
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Right: White Form Panel */}
        <div className="lg:col-span-7 bg-surface p-7 sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <FloatingField
                id="contact-name"
                label="Name"
                value={formData.name}
                onChange={(val) => setFormData({ ...formData, name: val })}
              />
              <FloatingField
                id="contact-email"
                label="Email"
                type="email"
                value={formData.email}
                onChange={(val) => setFormData({ ...formData, email: val })}
              />
            </div>

            <FloatingField
              id="contact-subject"
              label="Subject"
              value={formData.subject}
              onChange={(val) => setFormData({ ...formData, subject: val })}
            />

            <FloatingField
              id="contact-message"
              label="Message"
              multiline
              value={formData.message}
              onChange={(val) => setFormData({ ...formData, message: val })}
            />

            <motion.button
              type="submit"
              disabled={formState !== "idle"}
              whileHover={
                prefersReducedMotion || formState !== "idle"
                  ? undefined
                  : { scale: 1.02 }
              }
              whileTap={
                prefersReducedMotion || formState !== "idle"
                  ? undefined
                  : { scale: 0.98 }
              }
              className="btn-primary group w-full flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed"
            >
              <AnimatePresence mode="wait" initial={false}>
                {formState === "idle" && (
                  <motion.span
                    key="idle"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Send size={17} aria-hidden="true" />
                    <span>Send Message</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                      aria-hidden="true"
                    />
                  </motion.span>
                )}

                {formState === "sending" && (
                  <motion.span
                    key="sending"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Loader2
                      size={17}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                    <span>Sending...</span>
                  </motion.span>
                )}

                {formState === "sent" && (
                  <motion.span
                    key="sent"
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, scale: 0.8 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 22,
                    }}
                    className="inline-flex items-center gap-2 text-accent"
                  >
                    <CheckCircle size={18} aria-hidden="true" />
                    <span className="text-surface">Message Sent!</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </form>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
