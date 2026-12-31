"use client";

import { motion, easeOut } from "framer-motion";

const skillGroups = [
  {
    label: "Frontend Development",
    skills: [
      "React.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "React Native",
      "Vue.js",
      "Angular",
      "Redux",
      "HTML5",
      "CSS3",
      "Responsive Web Design",
      "Microfrontend Architecture",
    ],
  },
  {
    label: "Backend Development",
    skills: [
      "Node.js",
      "NestJS",
      "Express.js",
      "REST APIs",
      "Microservices Architecture",
    ],
  },
  {
    label: "Cloud & CI/CD",
    skills: [
      "Microsoft Azure",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "CI/CD Workflows",
    ],
  },
  {
    label: "Tools & Collaboration",
    skills: ["Git", "GitHub", "Figma", "Jira", "Confluence", "Agile/Scrum"],
  },
];

export default function Skill() {
  return (
    <section id="skill" className="py-24">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: easeOut }}
        className="text-xs font-bold tracking-[0.15em] uppercase text-[var(--color-accent)] mb-12"
      >
        Skills
      </motion.h2>

      <div className="space-y-8">
        {skillGroups.map((group, idx) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08, duration: 0.4, ease: easeOut }}
          >
            <h3 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-3">
              {group.label}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span key={skill} className="tag">{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
