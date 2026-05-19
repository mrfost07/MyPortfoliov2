"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaFacebook, FaTwitterSquare } from "react-icons/fa";
import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";
import { SiLeetcode } from "react-icons/si";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

/**
 * Render description with {name} and {designation} placeholders replaced
 * by inline colored spans (admin form documents this feature).
 */
function renderDescription(description, profile) {
  if (!description) return null;
  const parts = description.split(/(\{name\}|\{designation\})/gi);
  return parts.map((part, i) => {
    if (part.toLowerCase() === "{name}") {
      return <span key={i} className="text-pink-400">{profile.name}</span>;
    }
    if (part.toLowerCase() === "{designation}") {
      return <span key={i} className="text-[var(--accent)]">{profile.designation}</span>;
    }
    return <span key={i}>{part}</span>;
  });
}

export default function HeroSection({ profile }) {
  return (
    <section className="relative min-h-[90vh] flex items-center py-16 lg:py-24">
      {/* Subtle grid + spotlight background */}
      <div className="absolute inset-0 -z-10 bg-grid bg-spotlight" />

      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left — text */}
        <div className="flex flex-col gap-6">
          {/* Availability badge */}
          <motion.div {...fadeUp(0)}>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] text-xs text-[var(--fg-muted)]">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse-soft" />
              Available for work
            </span>
          </motion.div>

          {/* Name + role */}
          <motion.div {...fadeUp(0.1)} className="flex flex-col gap-2">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1]">
              {profile.name}
            </h1>
            <p className="text-xl sm:text-2xl text-[var(--accent)] font-medium">
              {profile.designation}
            </p>
          </motion.div>

          {/* Short bio */}
          {profile.description && (
            <motion.p {...fadeUp(0.2)} className="text-[var(--fg-muted)] text-base lg:text-lg max-w-lg leading-relaxed">
              {renderDescription(profile.description, profile)}
            </motion.p>
          )}

          {/* CTAs */}
          <motion.div {...fadeUp(0.3)} className="flex flex-wrap items-center gap-3">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white"
              style={{ background: "var(--grad-cta)" }}
            >
              Contact me <RiContactsFill size={16} />
            </Link>
            <Link
              href={profile.resume || "#"}
              target="_blank"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border border-[var(--border)] text-white hover:border-[var(--accent)] transition-colors duration-200"
            >
              Resume <MdDownload size={16} />
            </Link>
          </motion.div>

          {/* Social icons */}
          <motion.div {...fadeUp(0.4)} className="flex items-center gap-4">
            {[
              { href: profile.github, Icon: BsGithub },
              { href: profile.linkedin, Icon: BsLinkedin },
              { href: profile.facebook, Icon: FaFacebook },
              { href: profile.leetcode, Icon: SiLeetcode },
              { href: profile.twitter, Icon: FaTwitterSquare },
            ].map(({ href, Icon }, i) => (
              <Link
                key={i}
                href={href || "#"}
                target="_blank"
                className="text-[var(--fg-subtle)] hover:text-[var(--accent)] transition-colors duration-200"
              >
                <Icon size={20} />
              </Link>
            ))}
          </motion.div>
        </div>

        {/* Right — profile image */}
        <motion.div
          className="flex justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
            {/* Accent ring */}
            <div className="absolute inset-0 rounded-2xl border border-[var(--accent)] opacity-20 scale-105" />
            <Image
              src={profile.profile_image || "/profile.png"}
              alt={profile.name}
              fill
              className="object-cover rounded-2xl"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
