"use client";
import { useState, useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SectionHeading from "../../helper/section-heading";

export default function Achievements({ achievements }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [selected, setSelected] = useState(null);

  const has = achievements?.length > 0;

  const next = useCallback(() => {
    if (!has) return;
    setDirection(1);
    setCurrentIndex((p) => (p + 1) % achievements.length);
  }, [achievements?.length, has]);

  const prev = useCallback(() => {
    if (!has) return;
    setDirection(-1);
    setCurrentIndex((p) => (p - 1 + achievements.length) % achievements.length);
  }, [achievements?.length, has]);

  useEffect(() => {
    if (!has || achievements.length <= 1) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next, has, achievements?.length]);

  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selected]);

  const slideVariants = {
    enter: (d) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1, transition: { duration: 0.35 } },
    exit: (d) => ({ x: d > 0 ? -80 : 80, opacity: 0, transition: { duration: 0.35 } }),
  };

  const current = has ? achievements[currentIndex] : null;

  return (
    <section id="achievements" className="section border-t border-[var(--border-subtle)]">
      <SectionHeading eyebrow="Recognition" title="Achievements" />

      {has ? (
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Carousel */}
          <div className="relative overflow-hidden rounded-xl aspect-[4/3] bg-[var(--bg-surface)] cursor-pointer"
            onClick={() => setSelected(current)}>
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div key={currentIndex} custom={direction}
                variants={slideVariants} initial="enter" animate="center" exit="exit"
                className="absolute inset-0">
                {current?.image ? (
                  <Image src={current.image} alt={current.title} fill className="object-contain" sizes="800px" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[var(--fg-subtle)]">No image</div>
                )}
              </motion.div>
            </AnimatePresence>

            {achievements.length > 1 && (
              <>
                <button onClick={(e) => { e.stopPropagation(); prev(); }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 text-white hover:text-[var(--accent)] transition-colors z-10">
                  <ChevronLeft size={22} />
                </button>
                <button onClick={(e) => { e.stopPropagation(); next(); }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 text-white hover:text-[var(--accent)] transition-colors z-10">
                  <ChevronRight size={22} />
                </button>
              </>
            )}
          </div>

          {/* Caption */}
          <AnimatePresence mode="wait">
            <motion.div key={currentIndex}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }} className="text-center mt-4">
              <h3 className="text-white font-semibold text-lg">{current?.title}</h3>
              {current?.date && <p className="text-[var(--accent)] text-sm mt-0.5">{current.date}</p>}
              {current?.description && <p className="text-[var(--fg-muted)] text-sm mt-1 line-clamp-2">{current.description}</p>}
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          {achievements.length > 1 && (
            <div className="flex justify-center gap-2 mt-4">
              {achievements.map((_, i) => (
                <button key={i}
                  onClick={() => { setDirection(i > currentIndex ? 1 : -1); setCurrentIndex(i); }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? "bg-[var(--accent)] w-6" : "bg-[var(--border)] w-1.5"}`} />
              ))}
            </div>
          )}
        </motion.div>
      ) : (
        <p className="text-[var(--fg-subtle)] text-center py-8">No achievements yet.</p>
      )}

      {/* Modal */}
      {typeof window !== "undefined" && createPortal(
        <AnimatePresence>
          {selected && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/90"
              onClick={() => setSelected(null)}>
              <motion.div initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.92 }}
                onClick={(e) => e.stopPropagation()} className="relative max-w-4xl w-full">
                {/* Close inside top-right */}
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
                  {selected.date && <p className="text-[var(--accent)] mt-1 text-sm">{selected.date}</p>}
                  {selected.description && <p className="text-[var(--fg-muted)] text-sm mt-2 max-w-2xl mx-auto">{selected.description}</p>}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
