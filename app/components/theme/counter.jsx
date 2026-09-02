"use client";
import { useEffect, useRef, useState } from "react";

// Replaces the template's purecounter spans
// (<span class="purecounter" data-purecounter-end="98">).
export default function Counter({ end = 0, duration = 2 }) {
    const ref = useRef(null);
    const [value, setValue] = useState(0);
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el || started) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setStarted(true);
            },
            { threshold: 0.3 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [started]);

    useEffect(() => {
        if (!started) return;

        const total = duration * 1000;
        const startedAt = performance.now();
        let frame;

        const tick = (now) => {
            const progress = Math.min((now - startedAt) / total, 1);
            // ease-out so it settles like the original counter
            setValue(Math.round(end * (1 - Math.pow(1 - progress, 3))));
            if (progress < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [started, end, duration]);

    return (
        <span ref={ref} className="font-heading">
            {value}
        </span>
    );
}
