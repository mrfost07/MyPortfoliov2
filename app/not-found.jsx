import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="font-display text-6xl font-bold text-white">404</h1>
      <p className="mt-4 text-lg text-[var(--fg-muted)]">Page Not Found</p>
      <p className="mt-2 text-sm text-[var(--fg-subtle)]">Sorry, the page you are looking for does not exist.</p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white"
        style={{ background: "var(--grad-cta)" }}
      >
        Go to Home
      </Link>
    </div>
  );
};