
"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  ArrowUpRight,
  Globe2,
} from "lucide-react";

const contacts = [
  {
    title: "Email",
    value: "aniketsingh31318@gmail.com",
    description: "For professional enquiries and collaborations",
    href: "mailto:aniketsingh31318@gmail.com",
    icon: Mail,
    color: "blue",
  },
  {
    title: "Phone",
    value: "+91 91424 09940",
    description: "Available for a direct conversation",
    href: "tel:+919142409940",
    icon: Phone,
    color: "purple",
  },
];

const socials = [
  {
    title: "GitHub",
    handle: "AniketSingh5",
    description: "Explore my code and projects",
    href: "https://github.com/AniketSingh5",
    mark: "GH",
  },
  {
    title: "LinkedIn",
    handle: "aniket-singh0407",
    description: "Connect with me professionally",
    href: "https://www.linkedin.com/in/aniket-singh0407/",
    mark: "in",
  },
];

function ContactCard({
  item,
}: {
  item: (typeof contacts)[number];
}) {
  const Icon = item.icon;
  const isBlue = item.color === "blue";

  return (
    <motion.a
      href={item.href}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="glass-card group flex min-h-[100px] w-full min-w-0 items-center gap-4 p-5"
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
          isBlue
            ? "border-blue-400/20 bg-blue-500/10 text-blue-300"
            : "border-purple-400/20 bg-purple-500/10 text-purple-300"
        }`}
      >
        <Icon size={20} strokeWidth={1.8} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="mb-1 text-xs font-semibold uppercase tracking-[1.5px] text-gray-500">
          {item.title}
        </p>

        <p className="break-all text-sm font-semibold text-white sm:text-base">
          {item.value}
        </p>

        <p className="mt-1 text-xs leading-6 text-gray-400">
          {item.description}
        </p>
      </div>

      <ArrowUpRight
        size={17}
        className="shrink-0 text-gray-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-300"
      />
    </motion.a>
  );
}

function SocialCard({
  item,
}: {
  item: (typeof socials)[number];
}) {
  return (
    <motion.a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="glass-card group flex min-h-[100px] w-full min-w-0 items-center gap-4 p-5"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-base font-bold text-purple-300">
        {item.mark}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-base font-semibold text-white">
          {item.title}
        </p>

        <p className="mt-1 break-all text-xs text-gray-400">
          {item.handle}
        </p>

        <p className="mt-1 text-xs leading-6 text-gray-500">
          {item.description}
        </p>
      </div>

      <ArrowUpRight
        size={17}
        className="shrink-0 text-gray-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-300"
      />
    </motion.a>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-blue-600/[0.07] blur-[140px]" />

        <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-purple-600/[0.06] blur-[120px]" />

        <div className="absolute right-0 top-1/3 h-[300px] w-[300px] rounded-full bg-cyan-500/[0.05] blur-[120px]" />
      </div>

      <div className="container relative z-10">
        {/* Heading - matches Experience */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-4">
            LET'S CONNECT
          </p>

          <h2 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Let's Build Something{" "}
            <span className="gradient-text">
              Extraordinary.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-gray-400">
            Great ideas start with a conversation. Whether you
            have a project in mind, a collaboration opportunity,
            or simply want to connect, I'd love to hear from you.
          </p>
        </motion.div>

        {/* Contact and social cards */}
        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-0"
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="h-8 w-1 rounded-full bg-gradient-to-b from-blue-400 to-indigo-500" />

              <div>
                <h3 className="text-base font-semibold text-white">
                  Contact Details
                </h3>

                <p className="mt-0.5 text-xs text-gray-500">
                  Reach out directly
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {contacts.map((item) => (
                <ContactCard key={item.title} item={item} />
              ))}
            </div>
          </motion.div>

          {/* Digital Presence */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="min-w-0"
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="h-8 w-1 rounded-full bg-gradient-to-b from-purple-400 to-pink-500" />

              <div>
                <h3 className="text-base font-semibold text-white">
                  Digital Presence
                </h3>

                <p className="mt-0.5 text-xs text-gray-500">
                  Find me across the web
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {socials.map((item) => (
                <SocialCard key={item.title} item={item} />
              ))}
            </div>

            <div className="glass-card mt-4 flex items-center gap-3 p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-400/10">
                <Globe2 size={18} className="text-emerald-300" />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">
                  Open to Opportunities
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Let's discuss your next idea
                </p>
              </div>

              <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-14 border-t border-white/[0.08] pt-7 sm:mt-16">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <p className="text-sm font-semibold tracking-wide text-white">
                Aniket Singh<span className="text-blue-400">.</span>
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Web Developer · Shopify Developer
              </p>
            </div>

            <p className="text-xs text-gray-500 sm:text-sm">
              © 2026 Aniket Singh. All rights reserved.
            </p>

            <a
              href="#home"
              className="inline-flex items-center gap-2 text-xs font-medium text-gray-400 transition-colors hover:text-blue-300 sm:text-sm"
            >
              Back to top
              <ArrowUpRight size={15} />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
