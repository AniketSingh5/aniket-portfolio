
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Code2,
  ShoppingBag,
  Layers3,
  Sparkles,
} from "lucide-react";

const technologies = [
  "Next.js",
  "React",
  "JavaScript",
  "Node.js",
  "Shopify Liquid",
];

export default function Hero() {
  return (
<section
  id="home"
  className="relative isolate min-h-screen scroll-mt-24 overflow-hidden bg-[#080a10] pb-20 pt-[210px] sm:pt-[210px] lg:pt-[210px]"
>
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_38%,rgba(37,99,235,0.16),transparent_42%)]" />

      <div className="pointer-events-none absolute -left-40 top-40 -z-10 h-[450px] w-[450px] rounded-full bg-blue-600/[0.08] blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[350px] w-[350px] rounded-full bg-purple-600/[0.07] blur-[130px]" />

      <div className="container mx-auto grid w-full grid-cols-1 items-center gap-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="min-w-0"
        >
          {/* INTRO LABEL */}
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-blue-400" />
            <span className="text-xs font-semibold tracking-[3px] text-blue-300">
              HELLO, I'M ANIKET SINGH
            </span>
          </div>

          {/* MAIN HEADING */}
          <h1 className="max-w-[700px] text-[44px] font-bold leading-[1.12] tracking-[-2px] text-white sm:text-6xl xl:text-[76px]">
            Building
            <br />
            <span className="gradient-text">Digital</span> Experiences.
            <br />
            <span className="gradient-text">Web & Shopify</span>
            <br />
            Developer.
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-8 max-w-[560px] text-base leading-8 text-gray-400 sm:text-lg">
            I create modern websites and high-quality Shopify
            experiences with clean code, thoughtful design
            and a focus on performance.
          </p>

          {/* SPECIALTIES */}
          <div className="mt-9 flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-3 rounded-xl border border-blue-400/20 bg-blue-400/[0.07] px-5 py-3.5">
              <Code2 size={19} className="shrink-0 text-blue-400" />
              <span className="text-sm font-medium text-gray-200">
                Web Developer
              </span>
            </div>

            <div className="inline-flex items-center gap-3 rounded-xl border border-purple-400/20 bg-purple-400/[0.07] px-5 py-3.5">
              <ShoppingBag size={19} className="shrink-0 text-purple-400" />
              <span className="text-sm font-medium text-gray-200">
                Shopify Developer
              </span>
            </div>
          </div>

          {/* CALL TO ACTIONS */}
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#projects"
              className="group inline-flex min-h-[58px] w-full items-center justify-center gap-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-500 px-7 text-sm font-semibold text-white shadow-[0_10px_35px_rgba(37,99,235,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(37,99,235,0.35)] sm:w-[215px]"
            >
              View My Projects
              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="/resume/Aniket-Singh-Resume.pdf"
              download
              className="inline-flex min-h-[58px] w-full items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.035] px-7 text-sm font-semibold text-gray-200 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:bg-blue-400/[0.08] sm:w-[215px]"
            >
              <Download size={18} className="text-blue-400" />
              Download Resume
            </a>
          </div>

          {/* TECHNOLOGIES */}
          <div className="mt-16 max-w-[570px] border-t border-white/10 pt-8">
            <div className="mb-6 flex items-center gap-3">
              <Layers3 size={16} className="text-blue-400" />
              <p className="text-[11px] font-bold tracking-[3px] text-gray-500">
                TECHNOLOGIES I WORK WITH
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/10 bg-white/[0.035] px-4 py-2.5 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-blue-400/40 hover:bg-blue-400/[0.08] hover:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto flex w-full max-w-[460px] items-center justify-center px-6 py-12 sm:px-10 lg:px-5"
        >
          {/* GLOW */}
          <div className="absolute h-[340px] w-[340px] rounded-full bg-blue-500/10 blur-[110px]" />

          {/* ORBIT */}
          <div className="relative flex aspect-square w-full items-center justify-center rounded-full border border-blue-400/10">
            <div className="absolute inset-5 rounded-full border border-dashed border-blue-400/20" />
            <div className="absolute inset-14 rounded-full border border-purple-400/20" />

            <div className="absolute h-64 w-64 rounded-full bg-gradient-to-br from-blue-500/15 via-transparent to-purple-500/15 blur-2xl" />

            {/* IDENTITY CARD */}
            <div className="relative z-10 flex h-56 w-56 flex-col items-center justify-center rounded-[36px] border border-white/10 bg-[#111521]/95 shadow-[0_0_80px_rgba(59,130,246,0.15)] backdrop-blur-2xl sm:h-64 sm:w-64">
              <div className="mb-5 flex h-[68px] w-[68px] items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-400/10">
                <Code2 size={36} className="text-blue-400" />
              </div>

              <p className="gradient-text text-6xl font-bold tracking-tight">
                AS.
              </p>

              <p className="mt-4 text-sm font-bold tracking-[3px] text-white">
                ANIKET SINGH
              </p>

              <div className="mt-3 flex items-center gap-2">
                <Sparkles size={12} className="text-blue-400" />
                <span className="text-[10px] tracking-[2px] text-gray-500">
                  CREATIVE DEVELOPER
                </span>
              </div>
            </div>

            {/* WEB DEVELOPMENT CARD */}
            <div className="absolute -right-3 top-[20%] z-20 flex items-center gap-3 rounded-xl border border-blue-400/20 bg-[#111521] px-4 py-3 shadow-2xl sm:-right-8">
              <Code2 size={21} className="shrink-0 text-blue-400" />
              <div>
                <p className="whitespace-nowrap text-xs font-semibold text-white">
                  Web Developer
                </p>
                <p className="mt-1 text-[10px] text-gray-500">
                  Full Stack
                </p>
              </div>
            </div>

            {/* SHOPIFY DEVELOPMENT CARD */}
            <div className="absolute -bottom-1 -left-3 z-20 flex items-center gap-3 rounded-xl border border-purple-400/20 bg-[#111521] px-4 py-3 shadow-2xl sm:-left-8">
              <ShoppingBag size={21} className="shrink-0 text-purple-400" />
              <div>
                <p className="whitespace-nowrap text-xs font-semibold text-white">
                  Shopify Developer
                </p>
                <p className="mt-1 text-[10px] text-gray-500">
                  Liquid & E-commerce
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
