"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-base)]">
      <div className="mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[var(--fg-subtle)] text-sm">
          © {new Date().getFullYear()}{" "}
          <Link href="https://www.facebook.com/renier.dgaf" target="_blank"
            className="text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors">
            Mark Renier Fostanes
          </Link>
        </p>

        <div className="flex items-center gap-4">
          {[
            { href: "https://github.com/mrfost07", Icon: BsGithub },
            { href: "https://www.linkedin.com/in/mark-renier-fostanes-116020272/", Icon: BsLinkedin },
            { href: "https://www.facebook.com/renier.dgaf", Icon: FaFacebook },
          ].map(({ href, Icon }, i) => (
            <Link key={i} href={href} target="_blank"
              className="text-[var(--fg-subtle)] hover:text-[var(--accent)] transition-colors duration-200">
              <Icon size={18} />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
