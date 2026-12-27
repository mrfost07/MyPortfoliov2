"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// Port of "01. PreLoader Js" from assets/js/main.js.
// Black panel covers the page, the bottom edge bulges into a curve, flattens,
// then the whole thing slides up off screen.
const INITIAL = "M0,1005S175,995,500,995s500,5,500,5V0H0Z";
const CURVE = "M0 502S175 272 500 272s500 230 500 230V0H0Z";
const FLAT = "M0 2S175 1 500 1s500 1 500 1V0H0Z";

// Don't hold the loading screen for long if the portrait is slow.
const HERO_IMAGE_TIMEOUT = 2000;

// The reveal shouldn't start until the hero portrait has actually decoded,
// otherwise it pops in after the curtain has already gone up.
function heroImageReady() {
    return new Promise((resolve) => {
        const timeout = setTimeout(resolve, HERO_IMAGE_TIMEOUT);
        const done = () => {
            clearTimeout(timeout);
            resolve();
        };

        const img = document.querySelector(".banner-three-man img");
        // Pages without a hero (404, error) have nothing to wait for.
        if (!img) return done();

        if (img.complete && img.naturalWidth > 0) {
            // decode() waits for the pixels, not just the bytes
            img.decode?.().then(done, done) ?? done();
            return;
        }
        img.addEventListener("load", () => (img.decode?.().then(done, done) ?? done()), { once: true });
        img.addEventListener("error", done, { once: true });
    });
}

export default function Preloader() {
    const pathname = usePathname();
    const rootRef = useRef(null);
    const pathRef = useRef(null);
    const headingRef = useRef(null);
    const [done, setDone] = useState(false);

    useEffect(() => {
        if (pathname?.startsWith("/admin")) {
            setDone(true);
            return;
        }
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setDone(true);
            return;
        }

        let timeline;
        let cancelled = false;

        Promise.all([import("gsap"), heroImageReady()]).then(([{ gsap }]) => {
            if (cancelled || !rootRef.current) return;

            timeline = gsap.timeline({ onComplete: () => setDone(true) });

            timeline
                .to(headingRef.current, {
                    y: -80,
                    opacity: 0,
                    duration: 0.25,
                })
                .to(pathRef.current, {
                    duration: 0.3,
                    attr: { d: CURVE },
                    ease: "power2.inOut",
                })
                .to(pathRef.current, {
                    duration: 0.3,
                    attr: { d: FLAT },
                    ease: "power2.inOut",
                })
                .to(rootRef.current, {
                    y: "-130%",
                    duration: 0.45,
                    ease: "power4.inOut",
                });
        });

        return () => {
            cancelled = true;
            timeline?.kill();
        };
    }, [pathname]);

    // Keep the page still behind the curtain.
    useEffect(() => {
        if (done || pathname?.startsWith("/admin")) return;
        document.body.style.overflow = "hidden";
        return () => { document.body.style.overflow = ""; };
    }, [done, pathname]);

    if (done || pathname?.startsWith("/admin")) return null;

    return (
        <div className="preloader" ref={rootRef}>
            <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
                <path ref={pathRef} id="preloaderSvg" d={INITIAL}></path>
            </svg>
            <div className="preloader-heading" ref={headingRef}>
                <div className="load-text">
                    {"Loading".split("").map((letter, i) => (
                        <span key={i}>{letter}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}
