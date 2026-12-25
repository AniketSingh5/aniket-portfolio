
"use client";

import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Code2,
  ShoppingBag,
  GraduationCap,
} from "lucide-react";

const experiences = [
  {
    number: "01",
    role: "Web Development",
    company: "TeleTech",
    period: "Project Experience",
    type: "FULL STACK DEVELOPMENT",
    icon: Code2,
    description:
      "Worked on developing and maintaining a business website and admin platform, implementing frontend interfaces, backend APIs, authentication, role-based permissions and customer management.",
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },
  {
    number: "02",
    role: "Shopify Theme Development",
    company: "ForTheTable",
    period: "E-commerce Project Experience",
    type: "SHOPIFY DEVELOPMENT",
    icon: ShoppingBag,
    description:
      "Worked on Shopify theme customization, improving product search relevance, enhancing shopping interactions, troubleshooting theme functionality and optimizing frontend performance.",
    technologies: [
      "Shopify",
      "Liquid",
      "JavaScript",
      "CSS",
      "Performance Optimization",
    ],
  },
];

const additionalExperience = [
  {
    icon: BriefcaseBusiness,
    title: "Practical Development",
    description:
      "Working on real-world website features, debugging and improvements.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description:
      "Expanding technical knowledge through hands-on development and problem-solving.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-padding relative overflow-hidden"
    >
      <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-blue-600/5 blur-[120px]" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-4">MY JOURNEY</p>

          <h2 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Experience &{" "}
            <span className="gradient-text">development journey.</span>
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-gray-400">
            Practical experience in building websites,
            developing application features and improving
            e-commerce experiences.
          </p>
        </motion.div>

        <div className="relative mt-14 space-y-7">
          <div className="absolute bottom-10 left-6 top-10 hidden w-px bg-gradient-to-b from-blue-500/70 via-purple-500/40 to-transparent sm:block" />

          {experiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="glass-card relative p-7 transition duration-300 hover:border-blue-400/40 sm:ml-16 sm:p-9"
              >
                <div className="absolute -left-[57px] top-10 hidden h-11 w-11 items-center justify-center rounded-full border border-blue-400/30 bg-[#11131b] text-blue-400 sm:flex">
                  <Icon size={20} />
                </div>

                <div className="flex flex-col justify-between gap-5 sm:flex-row">
                  <div>
                    <p className="text-xs font-bold tracking-[2px] text-blue-400">
                      {item.type}
                    </p>

                    <h3 className="mt-3 text-2xl font-bold text-white">
                      {item.role}
                    </h3>

                    <p className="mt-2 text-lg text-gray-300">
                      {item.company}
                    </p>
                  </div>

                  <div className="h-fit w-fit rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-gray-400">
                    {item.period}
                  </div>
                </div>

                <p className="mt-6 max-w-3xl leading-8 text-gray-400">
                  {item.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {item.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {additionalExperience.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card flex gap-5 p-6"
              >
                <Icon
                  size={28}
                  className="shrink-0 text-blue-400"
                />

                <div>
                  <h3 className="font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-gray-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
