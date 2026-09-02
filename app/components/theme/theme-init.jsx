"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Replaces the template's `AOS.init()` call in assets/js/main.js.
export default function ThemeInit() {
    const pathname = usePathname();

    useEffect(() => {
        if (pathname?.startsWith("/admin")) return;

        let cancelled = false;
        let cleanup = () => {};

        import("aos").then((mod) => {
            if (cancelled) return;
            const aos = mod.default;

            aos.init({
                once: false,
                offset: 0,
                anchorPlacement: "top-bottom",
                duration: 1000,
            });

            // Everything below the fold is uploaded imagery of unknown height,
            // so AOS's cached offsets go stale as those images arrive. Without
            // a refresh the elements never reach `aos-animate` and stay at
            // opacity 0 — i.e. blank gaps down the page.
            const refresh = () => aos.refresh();

            const images = Array.from(document.images);
            images.forEach((img) => {
                if (img.complete) return;
                img.addEventListener("load", refresh);
                img.addEventListener("error", refresh);
            });

            window.addEventListener("load", refresh);
            const timers = [400, 1200, 2500].map((ms) => setTimeout(refresh, ms));

            cleanup = () => {
                window.removeEventListener("load", refresh);
                images.forEach((img) => {
                    img.removeEventListener("load", refresh);
                    img.removeEventListener("error", refresh);
                });
                timers.forEach(clearTimeout);
            };
        });

        return () => {
            cancelled = true;
            cleanup();
        };
    }, [pathname]);

    // The theme's "01. Smooth Scroll Js" uses GSAP ScrollSmoother, a paid Club
    // GreenSock plugin. Lenis gives the same inertia and — unlike a transform
    // based smoother — drives native scroll, so `position: sticky` (the "works"
    // backdrop) and the sticky header keep working.
    useEffect(() => {
        if (pathname?.startsWith("/admin")) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let lenis;
        let frame;
        let cancelled = false;

        import("lenis").then(({ default: Lenis }) => {
            if (cancelled) return;

            lenis = new Lenis({
                duration: 1.1,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                smoothWheel: true,
                // Native momentum already feels right on touch devices.
                syncTouch: false,
            });

            const raf = (time) => {
                lenis.raf(time);
                frame = requestAnimationFrame(raf);
            };
            frame = requestAnimationFrame(raf);

            // Hand in-page anchors (#about, #projects, …) to Lenis so they ease
            // instead of jumping.
            const onAnchorClick = (event) => {
                const link = event.target.closest?.('a[href^="#"], a[href^="/#"]');
                if (!link) return;
                const id = link.getAttribute("href").replace(/^\/?#/, "");
                if (!id) return;
                const target = document.getElementById(id);
                if (!target) return;
                event.preventDefault();
                lenis.scrollTo(target, { offset: -90 });
            };

            document.addEventListener("click", onAnchorClick);
            lenis._onAnchorClick = onAnchorClick;
        });

        return () => {
            cancelled = true;
            if (frame) cancelAnimationFrame(frame);
            if (lenis?._onAnchorClick) document.removeEventListener("click", lenis._onAnchorClick);
            lenis?.destroy();
        };
    }, [pathname]);

    return null;
}
