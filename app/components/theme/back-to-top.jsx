"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Template equivalent: the `back_to_top()` helper in assets/js/main.js —
// the wrapper gets `back-to-top-btn-show` once you pass 300px.
export default function BackToTop() {
    const pathname = usePathname();
    const [show, setShow] = useState(false);

    useEffect(() => {
        const onScroll = () => setShow(window.scrollY > 300);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    if (pathname?.startsWith("/admin")) return null;

    return (
        <div className={`back-to-top-wrapper ${show ? "back-to-top-btn-show" : ""}`}>
            <button
                id="back_to_top"
                type="button"
                className="back-to-top-btn"
                aria-label="Back to top"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
                <svg width="12" height="7" viewBox="0 0 12 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11 6L6 1L1 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
        </div>
    );
}
