
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  ShoppingBag,
  ShieldCheck,
} from "lucide-react";

const projects = [
  {
    number: "01",
    category: "FULL STACK DEVELOPMENT",
    title: "TeleTech Website & Admin Platform",
    description:
      "A modern business website and administration platform with user authentication, role-based permissions, customer management, proposals and backend API integration.",
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    icon: ShieldCheck,
    gradient: "from-blue-500/20 to-cyan-500/5",
    link: "",
  },
  {
    number: "02",
    category: "SHOPIFY DEVELOPMENT",
    title: "ForTheTable E-commerce Optimization",
    description:
      "Shopify theme customization and store improvements, including search relevance, product interactions, cart functionality and frontend performance optimization.",
    technologies: [
      "Shopify",
      "Liquid",
      "JavaScript",
      "CSS",
      "Performance Optimization",
    ],
    icon: ShoppingBag,
    gradient: "from-purple-500/20 to-pink-500/5",
    link: "",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden"
    >
      <div className="absolute -left-40 top-40 h-96 w-96 rounded-full bg-purple-600/5 blur-[120px]" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-4">SELECTED WORK</p>

          <h2 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Projects that bring{" "}
            <span className="gradient-text">ideas to life.</span>
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-gray-400">
            A selection of development work showcasing my
            experience in full-stack development, e-commerce
            customization and website optimization.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-7 lg:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="glass-card group overflow-hidden transition duration-300 hover:-translate-y-2 hover:border-blue-400/40"
              >
                {/* Project Preview */}
                <div
                  className={`relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient}`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(91,140,255,0.12),transparent_65%)]" />

                  <div className="relative flex h-32 w-32 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition duration-500 group-hover:scale-110">
                    <Icon
                      size={65}
                      strokeWidth={1.2}
                      className="text-blue-300"
                    />
                  </div>

                  <span className="absolute left-7 top-7 text-sm font-semibold tracking-widest text-gray-400">
                    {project.number}
                  </span>

                  <Code2
                    size={22}
                    className="absolute bottom-7 right-7 text-gray-500"
                  />
                </div>

                {/* Project Details */}
                <div className="p-7 sm:p-9">
                  <p className="text-xs font-bold tracking-[2px] text-blue-400">
                    {project.category}
                  </p>

                  <h3 className="mt-4 text-2xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-4 leading-8 text-gray-400">
                    {project.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 font-semibold text-blue-400 transition hover:text-blue-300"
                      >
                        View Project
                        <ArrowUpRight size={18} />
                      </a>
                    ) : (
                      <span className="text-sm text-gray-500">
                        Project details available on request
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
