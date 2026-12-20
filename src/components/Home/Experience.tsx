"use client";

import { motion } from "framer-motion";

interface ExperienceItem {
  company: string;
  role: string;
  date: string;
  current?: boolean;
  details: string[];
  technologies: string[];
}

const experiences: ExperienceItem[] = [
  {
    company: "PlayCV.ai",
    role: "Software Engineer",
    date: "Dec 2025 - Dec 2026",
    current: false,
    details: [
      "Replaced synchronous HTTP requests with an event-driven background pipeline on GCP Cloud Tasks and Cloud Storage, cutting AI report delivery time by 85% (from ~5 minutes to under 45 seconds).",
      "Added a 3-minute session qualification gate to automatically drop incomplete calls before heavy LLM evaluation, reducing downstream OpenAI API and cloud compute costs by 25%.",
      "Integrated interactive Anam AI avatars with real-time WebRTC streaming, optimizing media stream pre-warming and connection lifecycles to achieve sub-1.5s latency and zero memory leaks.",
      "Implemented Stripe subscription workflows and webhook consumers using HMAC SHA-256 verification and RBAC field-locking, ensuring 100% payment-to-quota reconciliation and blocking unauthorized plan upgrades.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "GCP Cloud Tasks",
      "OpenAI API",
      "WebRTC",
      "Stripe",
      "Vitest",
    ],
  },
  {
    company: "Infinity IT Solutions",
    role: "Software Engineer",
    date: "Dec 2023 - Nov 2025",
    current: false,
    details: [
      "Engineered modular, component-based web applications for consumer and enterprise clients using Next.js, React, and TypeScript.",
      "Cut redundant network requests by 40% across high-traffic views through client-side caching and state synchronization with React Query and Redux Toolkit.",
      "Built Node.js REST APIs protected with JWT authentication and role-based access control (RBAC), securing sensitive endpoints across multiple user roles.",
      "Reduced initial page load time from ~3.8s to under 1.8s (over 50% improvement) across key entry pages through route-based code splitting, lazy loading, and asset compression.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "React Query",
      "Redux Toolkit",
      "JWT",
      "Tailwind CSS",
    ],
  },
  {
    company: "Metalogic Software Pvt. Ltd.",
    role: "Full Stack Developer Intern",
    date: "Jun 2023 - Sep 2023",
    current: false,
    details: [
      "Enabled instant real-time data sync using Socket.IO, eliminating manual polling and delivering live UI updates with sub-200ms event latency.",
      "Sped up analytics query speeds by 3× via targeted MongoDB indexing, rendering interactive Chart.js dashboards across 50K+ operational data records.",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "Chart.js",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 pt-12 pb-20 sm:pt-16 sm:pb-24 px-6 sm:px-10"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mb-8 sm:mb-10"
        >
          <p className="text-xs uppercase tracking-widest font-mono text-zinc-500 dark:text-zinc-400">
            Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-50 mt-2">
            Work History
          </h2>
        </motion.div>

        <div className="relative border-l border-zinc-200 dark:border-zinc-800 pl-8 space-y-12 max-w-3xl">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <span
                className={`absolute -left-[39px] top-1.5 w-3.5 h-3.5 rounded-full border ${
                  exp.current
                    ? "border-emerald-400 bg-emerald-500 ring-4 ring-emerald-500/20"
                    : "border-zinc-400 bg-zinc-200 dark:border-zinc-500 dark:bg-zinc-800"
                }`}
              />

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {exp.company}
              </h3>

              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">{exp.role}</p>

              <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                {exp.date}
              </p>

              <ul className="mt-4 space-y-2">
                {exp.details.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500 mt-2 flex-shrink-0" />
                    <span className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs text-zinc-700 dark:text-zinc-300 font-mono bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700 px-2.5 py-1 rounded-full transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
