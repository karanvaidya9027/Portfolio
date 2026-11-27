import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/navbar";
import { CursorGlow } from "@/components/ui/cursor-glow";
import { ParticleBackground } from "@/components/ui/particle-background";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading-sans",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Karan Gopal Vaidya | Full Stack & AI Systems Developer",
  description:
    "Portfolio of Karan Gopal Vaidya — Information Technology student specializing in scalable backend systems, Full Stack Web Development, and AI-driven vector search applications.",
  keywords: [
    "Karan Gopal Vaidya",
    "Full Stack Developer",
    "Backend Developer",
    "AI Systems Developer",
    "Python",
    "JavaScript",
    "FastAPI",
    "Next.js",
    "React.js",
    "Node.js",
    "RAG",
    "FAISS",
    "LLM APIs",
    "Portfolio",
  ],
  authors: [{ name: "Karan Gopal Vaidya" }],
  openGraph: {
    title: "Karan Gopal Vaidya | Full Stack & AI Systems Developer",
    description:
      "Portfolio of Karan Gopal Vaidya — Building scalable backend systems, REST APIs, and AI-driven vector search applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Karan Gopal Vaidya | Full Stack & AI Systems Developer",
    description:
      "Portfolio of Karan Gopal Vaidya — Building scalable backend systems, REST APIs, and AI-driven vector search applications.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body className="antialiased bg-background text-text bg-ocean-dots">
        <CursorGlow />
        <ParticleBackground />
        <Navbar />
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}
