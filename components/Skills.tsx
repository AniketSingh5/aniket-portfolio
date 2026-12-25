
"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  ShoppingBag,
  Wrench,
  Palette,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    icon: Code2,
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    description: "Creating APIs and scalable server-side applications.",
    icon: Server,
    skills: ["Node.js", "Express.js", "REST APIs", "Authentication"],
  },
  {
    title: "Database",
    description: "Managing and organizing application data.",
    icon: Database,
    skills: ["MongoDB", "Mongoose"],
  },
  {
    title: "E-commerce Development",
    description: "Customizing and optimizing online stores.",
    icon: ShoppingBag,
    skills: ["Shopify", "Liquid", "Shopify Themes", "Store Optimization"],
  },
  {
    title: "Tools & Workflow",
    description: "Development tools and version control.",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Postman", "npm"],
  },
  {
    title: "UI & Design",
    description: "Creating clean and user-friendly experiences.",
    icon: Palette,
    skills: ["Responsive Design", "CSS Animations", "UI Development"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-blue-600/5 blur-[120px]" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-4">MY EXPERTISE</p>

          <h2 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Technologies I work{" "}
            <span className="gradient-text">with.</span>
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-gray-400">
            A collection of technologies and tools I use to
            build modern websites, web applications and
            e-commerce experiences.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="glass-card group p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-400/40"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-blue-400 transition group-hover:bg-blue-500 group-hover:text-white">
                  <Icon size={25} />
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {group.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {group.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-gray-300 transition hover:border-blue-400/40 hover:text-blue-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
