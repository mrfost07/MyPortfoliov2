"use client";
import { motion } from "framer-motion";

/**
 * SectionHeading — replaces the repetitive [line][badge][line] pattern.
 * @param {string} eyebrow  - small label e.g. "Experience"
 * @param {string} title    - large display heading
 * @param {string} [description] - optional subtitle
 */
export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      className="mb-12 lg:mb-16"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, amount: 0.5 }}
    >
      {eyebrow && (
        <p className="eyebrow mb-3">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[var(--fg-muted)] text-base lg:text-lg max-w-2xl">
          {description}
        </p>
      )}
      <div className="mt-4 h-px w-16 bg-[var(--accent)]" />
    </motion.div>
  );
}
