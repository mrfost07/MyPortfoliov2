"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState, useEffect } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#education", label: "Education" },
  { href: "/#achievements", label: "Achievements" },
  { href: "/#certificates", label: "Certificates" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // All hooks must run unconditionally
  useEffect(() => {
    if (pathname?.startsWith("/admin")) return;
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (pathname?.startsWith("/admin")) return;
    const ids = navLinks.map((l) => l.href.replace("/#", ""));
    const observers = ids.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, [pathname]);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "backdrop-blur-md border-b border-[var(--border-subtle)] bg-[var(--bg-base)]/80" : "bg-transparent"}`}>
      <div className="flex items-center justify-between py-4">
        <Link href="/" className="font-display text-2xl font-bold text-[var(--accent)]">
          Renier F
        </Link>

        <button onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors p-1"
          aria-label="Toggle menu">
          {isOpen ? <HiX size={26} /> : <HiMenuAlt3 size={26} />}
        </button>

        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(({ href, label }) => {
            const id = href.replace("/#", "");
            const isActive = activeSection === id;
            return (
              <li key={href}>
                <Link href={href}
                  className={`px-3 py-1.5 rounded-md text-sm transition-colors duration-200 ${isActive ? "text-[var(--accent)]" : "text-[var(--fg-muted)] hover:text-white"}`}>
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile overlay */}
      <div className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={() => setIsOpen(false)} />

      {/* Mobile drawer */}
      <div className={`fixed top-0 right-0 h-full w-64 bg-[var(--bg-surface)] border-l border-[var(--border)] z-50 md:hidden transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between p-4 border-b border-[var(--border)]">
          <span className="font-display text-lg font-bold text-[var(--accent)]">Renier F</span>
          <button onClick={() => setIsOpen(false)} className="text-[var(--fg-muted)] hover:text-white transition-colors">
            <HiX size={22} />
          </button>
        </div>
        <ul className="flex flex-col p-4 gap-1">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[var(--fg-muted)] hover:text-white hover:bg-[var(--bg-elevated)] transition-colors duration-200">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
