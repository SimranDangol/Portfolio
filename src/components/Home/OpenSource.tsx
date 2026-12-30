"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, GitMerge } from "lucide-react";

interface Contribution {
  repo: string;
  pr: number;
  title: string;
  description: string;
  language: string;
}

const contributions: Contribution[] = [
  {
    repo: "alexeyco/simpletable",
    pr: 34,
    title: "Add support for multiple header rows",
    description:
      "Added a Header.Rows field rendering ordered multi-row headers with the single-row field kept as fallback. Approved by maintainer; closes issue #14.",
    language: "Go",
  },
  {
    repo: "lidaobing/python-lunardate",
    pr: 34,
    title: "Fix comparisons with datetime.date",
    description:
      "Fixed inconsistent LunarDate vs datetime.date equality and ordering, with doctests in both operand orders. Merged upstream; closes issue #31.",
    language: "Python",
  },
  {
    repo: "ClickHouse/ClickHouse",
    pr: 138078,
    title: "Clarify backup diagnostics under scoped privileges",
    description:
      "Improved error messaging when backup operations run under restricted permissions, merged upstream.",
    language: "C++",
  },
  {
    repo: "ClickHouse/clickhouse-js",
    pr: 1352,
    title: "Add test runner suite to Node.js CI",
    description:
      "Extended the CI pipeline to run the full test-runner suite, catching regressions before merge.",
    language: "TypeScript",
  },
  {
    repo: "supabase/supabase",
    pr: 54716,
    title: "Fix LlamaIndex guide metadata",
    description:
      "Corrected documentation frontmatter so the LlamaIndex guide matches sibling docs pages.",
    language: "MDX",
  },
  {
    repo: "dreamshiftdev/dreamshift",
    pr: 7725,
    title: "Fix stale to-do keys on GitHub imports",
    description:
      "Stopped imports from reusing old to-do keys and added a regression test. Merged upstream.",
    language: "TypeScript",
  },
];

export default function OpenSource() {
  return (
    <section
      id="open-source"
      className="bg-zinc-50/70 dark:bg-zinc-900/40 border-t border-zinc-200 dark:border-zinc-800 pt-12 pb-14 sm:pt-16 sm:pb-16 px-6 sm:px-10"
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
            Open Source
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-50 mt-2">
            Merged Pull Requests
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contributions.map((c, i) => (
            <motion.a
              key={c.pr}
              href={`https://github.com/${c.repo}/pull/${c.pr}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 hover:border-zinc-400 dark:hover:border-zinc-700/80 rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:hover:shadow-zinc-900/50"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <GitMerge
                    size={16}
                    className="text-emerald-600 dark:text-emerald-400 flex-shrink-0"
                  />
                  <span className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                    {c.repo}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full flex-shrink-0">
                  PR #{c.pr}
                  <ArrowUpRight
                    size={12}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>

              <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 mt-3 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
                {c.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mt-1">
                {c.description}
              </p>

              <div className="mt-3">
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-500 border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 rounded bg-zinc-50 dark:bg-zinc-950/60">
                  {c.language}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 text-center font-mono text-xs text-zinc-500 dark:text-zinc-400"
        >
          All contributions merged upstream — see more on{" "}
          <a
            href="https://github.com/SimranDangol"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-zinc-700 dark:hover:text-zinc-200"
          >
            GitHub
          </a>
          .
        </motion.p>
      </div>
    </section>
  );
}
