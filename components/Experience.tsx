"use client";

import { motion, easeOut } from "framer-motion";
import { FaCalendarAlt } from "react-icons/fa";

const experiences = [
  {
    title: "Full Stack Engineer",
    company: "Manulife",
    location: "Chengdu, China",
    period: "08/2022 – Present",
    summary:
      "Investment Management Platform — a Canada-based platform supporting 3.6 million investors and 5,000+ advisers across Asia.",
    highlights: [
      "Owned the end-to-end development of reusable investment transaction modules using React, TypeScript, and Node.js across 5 markets.",
      "Led frontend migration and contributed to backend APIs for an investment account onboarding flow serving 1,000+ new customers monthly.",
      "Redesigned the trade document generation system with reusable components, reducing complex report development time by 67%.",
      "Introduced Playwright UI test automation, reducing manual regression testing time by 50% per release.",
      "Developed a GitHub Copilot-based agentic AI solution that improved development efficiency by 40% and was adopted by 3 engineering teams.",
    ],
    technologies:
      "React.js · TypeScript · Node.js · NestJS · Express.js · MongoDB · REST APIs · Microservices · Microfrontends · Microsoft Azure · GitHub Actions",
  },
  {
    title: "Senior Frontend Engineer",
    company: "Newegg",
    location: "Chengdu, China",
    period: "08/2021 – 07/2022",
    summary:
      "Newegg Marketplace Platform — a US-based e-commerce marketplace providing 40,000+ sellers with tools to manage products, inventory, orders, and deliveries.",
    highlights: [
      "Led frontend architecture and development of Newegg's Seller Portal mobile app, supporting 40,000+ sellers across iOS and Android.",
      "Led the Angular-to-React migration, establishing the micro-frontend foundation and delivering the first production release within 3 months.",
      "Established a design token system and automated design compliance checks to standardize UI implementation.",
    ],
    technologies:
      "React.js · TypeScript · JavaScript · React Native · Redux · Angular · REST API · Git",
  },
  {
    title: "Frontend Engineer",
    company: "Hucai",
    location: "Guangzhou, China",
    period: "09/2017 – 06/2021",
    summary:
      "Internal HR & Logistics Management Systems — applications for employee attendance and logistics operations.",
    highlights: [
      "Developed React-based applications for internal HR and logistics management systems.",
      "Built reusable React components and implemented Redux state management to improve code maintainability.",
    ],
    technologies:
      "JavaScript (ES6) · TypeScript · React.js · Vue.js · SCSS · GitLab",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: easeOut }}
          className="mb-12 max-w-2xl"
        >
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]">
            Work Experience
          </p>
          <h2 className="mb-5 text-3xl font-black leading-tight text-[var(--color-text)] md:text-4xl">
            Professional experience
          </h2>
          <p className="text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
            End-to-end software delivery across investment management, e-commerce,
            and internal business platforms.
          </p>
        </motion.div>

        <div className="space-y-10 border-l border-[var(--color-border)] pl-5 md:space-y-12 md:pl-8">
          {experiences.map((experience, index) => (
            <motion.article
              key={experience.company}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.08, duration: 0.45, ease: easeOut }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[1.65rem] top-1.5 h-3 w-3 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-void)] md:-left-[2.15rem]"
              />
              <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[var(--color-text)]">
                    {experience.title}
                  </h3>
                  <p className="mt-1 font-medium text-[var(--color-accent)]">
                    {experience.company}
                  </p>
                  <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                    {experience.location}
                  </p>
                </div>
                <p className="flex shrink-0 items-center gap-2 text-xs text-[var(--color-text-muted)]">
                  <FaCalendarAlt aria-hidden="true" className="h-3 w-3" />
                  {experience.period}
                </p>
              </div>

              <p className="mb-4 text-sm leading-relaxed text-[var(--color-text-secondary)] md:text-base">
                {experience.summary}
              </p>

              <ul className="mb-4 space-y-2">
                {experience.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-sm leading-relaxed text-[var(--color-text-secondary)]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs leading-relaxed text-[var(--color-text-muted)]">
                <span className="font-semibold">Technologies:</span>{" "}
                {experience.technologies}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
