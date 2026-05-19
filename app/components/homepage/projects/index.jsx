"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaCode, FaExternalLinkAlt } from "react-icons/fa";
import SectionHeading from "../../helper/section-heading";

export default function Projects({ projects }) {
  return (
    <section id="projects" className="section border-t border-[var(--border-subtle)]">
      <SectionHeading eyebrow="Work" title="Projects" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            className="card-surface overflow-hidden group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Image — 16:9 */}
            <div className="relative aspect-video overflow-hidden bg-[var(--bg-elevated)]">
              {project.image?.trim() ? (
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[var(--fg-subtle)] text-sm">
                  No image
                </div>
              )}
              {/* Hover overlay with links */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                {project.code_url && (
                  <Link href={project.code_url} target="_blank"
                    className="p-2.5 rounded-full bg-[var(--bg-surface)] text-white hover:text-[var(--accent)] transition-colors"
                    onClick={(e) => e.stopPropagation()}>
                    <FaCode size={18} />
                  </Link>
                )}
                {project.demo_url && (
                  <Link href={project.demo_url} target="_blank"
                    className="p-2.5 rounded-full bg-[var(--bg-surface)] text-white hover:text-[var(--accent)] transition-colors"
                    onClick={(e) => e.stopPropagation()}>
                    <FaExternalLinkAlt size={18} />
                  </Link>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col gap-2">
              <h3 className="text-white font-semibold text-base leading-snug">{project.name}</h3>
              {project.role && (
                <p className="text-[var(--accent)] text-xs font-medium">{project.role}</p>
              )}
              {project.description && (
                <p className="text-[var(--fg-muted)] text-sm leading-relaxed line-clamp-2">
                  {project.description}
                </p>
              )}
              {project.tools?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {project.tools.slice(0, 5).map((tool, j) => (
                    <span key={j} className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                      {tool}
                    </span>
                  ))}
                  {project.tools.length > 5 && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--bg-elevated)] text-[var(--fg-subtle)]">
                      +{project.tools.length - 5}
                    </span>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
