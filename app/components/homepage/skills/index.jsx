"use client";
import { motion } from "framer-motion";
import { skillsImage } from "@/utils/skill-image";
import Image from "next/image";
import SectionHeading from "../../helper/section-heading";

export default function Skills({ skills }) {
  const enabled = skills.filter((s) => s.is_enabled);

  return (
    <section id="skills" className="section border-t border-[var(--border-subtle)]">
      <SectionHeading eyebrow="Tech stack" title="Skills" />

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
        {enabled.map((skill, i) => {
          const img = skillsImage(skill.name);
          return (
            <motion.div
              key={skill.id || i}
              className="card-surface flex flex-col items-center gap-2 p-3 cursor-default"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              {img?.src ? (
                <Image
                  src={img.src}
                  alt={skill.name}
                  width={28}
                  height={28}
                  className="w-7 h-7 object-contain"
                />
              ) : (
                <span className="w-7 h-7 rounded bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent)] text-xs font-bold">
                  {skill.name.charAt(0)}
                </span>
              )}
              <p className="text-[var(--fg-muted)] text-[11px] text-center leading-tight">
                {skill.name}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
