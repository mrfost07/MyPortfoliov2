"use client";
import { motion } from "framer-motion";

/**
 * TimelineItem — single entry in a vertical timeline.
 * @param {string} title
 * @param {string} subtitle  - company or institution
 * @param {string} duration
 * @param {string} [description]
 * @param {number} index     - for staggered animation
 */
export function TimelineItem({ title, subtitle, duration, description, index = 0 }) {
  return (
    <motion.div
      className="relative pl-8 pb-10 last:pb-0"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* Vertical line */}
      <span className="absolute left-[7px] top-3 bottom-0 w-px bg-[var(--border)] last:hidden" />
      {/* Dot */}
      <span className="absolute left-0 top-[10px] w-3.5 h-3.5 rounded-full border-2 border-[var(--accent)] bg-[var(--bg-base)]" />

      <p className="text-xs text-[var(--accent)] mb-1 font-medium tracking-wide">{duration}</p>
      <h3 className="text-white font-semibold text-base sm:text-lg leading-snug">{title}</h3>
      <p className="text-[var(--fg-muted)] text-sm mt-0.5">{subtitle}</p>
      {description && (
        <p className="text-[var(--fg-subtle)] text-sm mt-2 leading-relaxed">{description}</p>
      )}
    </motion.div>
  );
}
