"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { BiLogoLinkedin } from "react-icons/bi";
import { CiLocationOn } from "react-icons/ci";
import { FaFacebook, FaStackOverflow } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoGithub, IoMdCall } from "react-icons/io";
import { MdAlternateEmail } from "react-icons/md";
import SectionHeading from "../../helper/section-heading";
import ContactForm from "./contact-form";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
  viewport: { once: true, amount: 0.3 },
});

export default function ContactSection({ profile }) {
  const socials = [
    { href: profile.github, Icon: IoLogoGithub },
    { href: profile.linkedin, Icon: BiLogoLinkedin },
    { href: profile.twitter, Icon: FaXTwitter },
    { href: profile.stackoverflow, Icon: FaStackOverflow },
    { href: profile.facebook, Icon: FaFacebook },
  ];

  return (
    <section id="contact" className="section border-t border-[var(--border-subtle)]">
      <SectionHeading eyebrow="Get in touch" title="Contact" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        {/* Form */}
        <motion.div {...fadeUp(0)}>
          <ContactForm />
        </motion.div>

        {/* Info */}
        <motion.div {...fadeUp(0.1)} className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            {[
              { Icon: MdAlternateEmail, value: profile.email },
              { Icon: IoMdCall, value: profile.phone },
              { Icon: CiLocationOn, value: profile.address },
            ].map(({ Icon, value }, i) => value && (
              <div key={i} className="flex items-center gap-3 text-[var(--fg-muted)] text-sm">
                <Icon size={18} className="text-[var(--accent)] shrink-0" />
                <span>{value}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {socials.map(({ href, Icon }, i) => href && (
              <Link key={i} href={href} target="_blank"
                className="p-2.5 rounded-full border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors duration-200">
                <Icon size={18} />
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
