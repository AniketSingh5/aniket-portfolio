
"use client";

import { motion } from "framer-motion";
import {
  Code2,
  MonitorSmartphone,
  Rocket,
  Layers3,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Development",
    description:
      "Writing structured, maintainable and scalable code.",
  },
  {
    icon: MonitorSmartphone,
    title: "Responsive Design",
    description:
      "Creating seamless experiences across devices.",
  },
  {
    icon: Rocket,
    title: "Performance Focus",
    description:
      "Building fast and optimized web applications.",
  },
  {
    icon: Layers3,
    title: "Full Stack Thinking",
    description:
      "Understanding both frontend and backend development.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-4">ABOUT ME</p>

          <h2 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Turning ideas into{" "}
            <span className="gradient-text">
              digital experiences.
            </span>
          </h2>

          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-lg leading-8 text-gray-300">
                I'm Aniket Singh, a passionate Web Developer
                interested in building modern, functional and
                visually engaging websites.
              </p>

              <p className="mt-6 leading-8 text-gray-400">
                I work with modern web technologies and enjoy
                developing responsive interfaces, building
                backend functionality, customizing e-commerce
                experiences and improving website performance.
              </p>

              <p className="mt-6 leading-8 text-gray-400">
                My focus is on writing clean code, solving
                practical problems and creating digital
                products that provide a great user experience.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                {["Next.js", "React", "Node.js", "MongoDB", "Shopify"].map(
                  (skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-blue-400/20 bg-blue-400/5 px-4 py-2 text-sm text-blue-300"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="glass-card p-6 transition hover:-translate-y-1 hover:border-blue-400/40"
                  >
                    <Icon
                      size={30}
                      className="mb-5 text-blue-400"
                    />

                    <h3 className="text-lg font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-400">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
