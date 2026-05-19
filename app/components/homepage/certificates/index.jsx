"use client";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Award, X, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "../../helper/section-heading";

export default function Certificates({ certificates }) {
  const [selected, setSelected] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const has = certificates?.length > 0;

  const next = useCallback(() => {
    if (!has) return;
    setDirection(1);
    setCurrentIndex((p) => (p + 1) % certificates.length);
  }, [certificates?.length, has]);

  const prev = useCallback(() => {
    if (!has) return;
    setDirection(-1);
    setCurrentIndex((p) => (p - 1 + certificates.length) % certificates.length);
  }, [certificates?.length, has]);

  const slideVariants = {
    enter: (d) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1, transition: { duration: 0.35 } },
    exit: (d) => ({ x: d > 0 ? -80 : 80, opacity: 0, transition: { duration: 0.35 } }),
  };

  const current = has ? certificates[currentIndex] : null;

  return (
    <section id="certificates" className="section border-t border-[var(--border-subtle)]">
      <SectionHeading eyebrow="Credentials" title="Certificates" />

      {has ? (
        <>
          {/* Mobile carousel */}
          <div className="sm:hidden">
            <div className="relative overflow-hidden rounded-xl aspect-[4/3] bg-[var(--bg-surface)] cursor-pointer"
              onClick={() => setSelected(current)}>
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div key={currentIndex} custom={direction}
                  variants={slideVariants} initial="enter" animate="center" exit="exit"
                  className="absolute inset-0">
                  {current?.image ? (
                    <Image src={current.image} alt={current.title} fill className="object-contain" sizes="100vw" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center"><Award size={40} className="text-[var(--fg-subtle)]" /></div>
                  )}
                </motion.div>
              </AnimatePresence>
              {certificates.length > 1 && (
                <>
                  <button onClick={(e) => { e.stopPropagation(); prev(); }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 text-white hover:text-[var(--accent)] transition-colors z-10">
                    <ChevronLeft size={20} />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); next(); }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 text-white hover:text-[var(--accent)] transition-colors z-10">
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={currentIndex}
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }} className="text-center mt-4">
                <h3 className="text-white font-semibold">{current?.title}</h3>
                {current?.issuer && <p className="text-[var(--accent)] text-sm">{current.issuer}</p>}
                {current?.date && <p className="text-[var(--fg-subtle)] text-xs">{current.date}</p>}
              </motion.div>
            </AnimatePresence>
            {certificates.length > 1 && (
              <div className="flex justify-center gap-2 mt-4">
                {certificates.map((_, i) => (
                  <button key={i}
                    onClick={() => { setDirection(i > currentIndex ? 1 : -1); setCurrentIndex(i); }}
                    className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? "bg-[var(--accent)] w-6" : "bg-[var(--border)] w-1.5"}`} />
                ))}
              </div>
            )}
          </div>

          {/* Desktop grid */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, i) => (
              <motion.div key={cert.id}
                className="card-surface overflow-hidden group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                viewport={{ once: true, amount: 0.2 }}
                onClick={() => setSelected(cert)}>
                <div className="relative aspect-video overflow-hidden bg-[var(--bg-elevated)]">
                  {cert.image ? (
                    <Image src={cert.image} alt={cert.title} fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 1024px) 50vw, 33vw" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Award size={36} className="text-[var(--fg-subtle)]" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white text-sm font-medium">View</span>
                  </div>
                </div>
                <div className="p-4 text-center">
                  <h3 className="text-white font-semibold text-sm group-hover:text-[var(--accent)] transition-colors line-clamp-1">{cert.title}</h3>
                  {cert.issuer && <p className="text-[var(--accent)] text-xs mt-0.5">{cert.issuer}</p>}
                  {cert.date && <p className="text-[var(--fg-subtle)] text-xs mt-0.5">{cert.date}</p>}
                </div>
              </motion.div>
            ))}
          </div>
        </>
      ) : (
        <p className="text-[var(--fg-subtle)] text-center py-8">No certificates yet.</p>
      )}

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90"
            onClick={() => setSelected(null)}>
            <motion.div initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.92 }}
              onClick={(e) => e.stopPropagation()} className="relative max-w-4xl w-full">
              <button onClick={() => setSelected(null)}
                className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-black/60 text-white hover:text-[var(--accent)] transition-colors">
                <X size={20} />
              </button>
              {selected.image && (
                <div className="relative w-full h-[55vh] rounded-xl overflow-hidden">
                  <Image src={selected.image} alt={selected.title} fill className="object-contain" sizes="100vw" />
                </div>
              )}
              <div className="text-center mt-4">
                <h2 className="text-xl font-bold text-white">{selected.title}</h2>
                {selected.issuer && <p className="text-[var(--accent)] mt-1 text-sm">{selected.issuer}</p>}
                {selected.date && <p className="text-[var(--fg-subtle)] text-sm">{selected.date}</p>}
                {selected.description && <p className="text-[var(--fg-muted)] text-sm mt-2 max-w-2xl mx-auto">{selected.description}</p>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
