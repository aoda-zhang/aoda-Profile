"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaArrowUpRightFromSquare } from "react-icons/fa6";

const capabilities = [
  {
    title: "Frontend Development",
    detail:
      "React.js · TypeScript · JavaScript (ES6+) · React Native · Vue.js · Angular · Redux · HTML5 · CSS3 · Responsive Web Design · Microfrontend Architecture",
  },
  {
    title: "Backend Development",
    detail:
      "Node.js · NestJS · Express.js · REST APIs · Microservices Architecture",
  },
  {
    title: "Cloud & CI/CD",
    detail:
      "Microsoft Azure · Docker · Kubernetes · GitHub Actions · CI/CD Workflows",
  },
  {
    title: "Tools & Collaboration",
    detail:
      "Git · GitHub · Figma · Jira · Confluence · Agile/Scrum",
  },
];

export default function TheEngineer() {
  return (
    <section id="engineer" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]">
            Professional Profile
          </p>

          <h2 className="mb-6 text-4xl font-black leading-tight text-[var(--color-text)] md:text-5xl">
            End-to-end delivery.
            <br />
            Scalable engineering.
          </h2>

          <p className="mb-10 max-w-lg text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
            Full Stack Engineer with 9+ years of experience, specializing in
            end-to-end delivery, scalable architecture, and AI-assisted
            engineering. My experience spans frontend and backend development,
            cloud and CI/CD workflows, and cross-functional collaboration.
          </p>

          <div className="mb-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
              Technical Skills
            </h3>
          </div>

          <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            {capabilities.map((capability) => (
              <div key={capability.title} className="py-5">
                <h3 className="mb-1.5 text-sm font-semibold text-[var(--color-text)]">
                  {capability.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {capability.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-9 rounded-2xl border border-[var(--color-border)] p-5 md:p-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-accent)]">
              Personal Project
            </p>
            <h3 className="mb-2 text-lg font-semibold text-[var(--color-text)]">
              PawHaven
            </h3>
            <p className="mb-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Open-source animal rescue platform for rescue management,
              adoption, and community engagement. Built from scratch with 7
              core modules, 3 independently deployable backend services, and
              automated CI/CD pipelines across Cloudflare and Vercel. The
              project also uses an end-to-end AI-assisted engineering workflow
              with OpenCode, from requirements analysis to architecture
              validation.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href="https://pawhaven.work/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
              >
                Visit live site
                <FaArrowUpRightFromSquare className="h-3 w-3" />
              </a>
              <a
                href="https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
              >
                View source code
                <FaGithub className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-5">
            <a
              href="https://github.com/aoda-zhang"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
            >
              <FaGithub className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/aodazhang"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
            >
              <FaLinkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
