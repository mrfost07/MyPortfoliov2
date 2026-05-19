"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "../../helper/section-heading";

export default function AboutSection({ profile }) {
  return (
    <section id="about" className="section border-t border-[var(--border-subtle)]">
      <SectionHeading eyebrow="About me" title="Who I am" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Image */}
        <motion.div
          className="flex justify-center order-1 lg:order-2"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="relative w-64 h-64 sm:w-72 sm:h-72">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-[var(--accent)] to-transparent opacity-20 blur-sm" />
            <Image
              src={profile.profile_image || "/profile.png"}
              alt={profile.name}
              fill
              className="object-cover rounded-2xl relative"
            />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          className="order-2 lg:order-1 flex flex-col gap-6"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="text-[var(--fg-muted)] text-base lg:text-lg leading-relaxed">
            {profile.bio || profile.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
