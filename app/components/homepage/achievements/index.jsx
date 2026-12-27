"use client";
import { useRef } from "react";
import { optimizedUrl } from "@/utils/image-source";

// Template section: `.feature-three-area` (the awards list with the image that
// follows your cursor). The original positions `.hover__reveal-bg` from
// custom-gsap.js; this does the same with a plain mousemove handler.
function RevealRow({ item, index }) {
  const rowRef = useRef(null);
  const bgRef = useRef(null);

  const handleMove = (event) => {
    const row = rowRef.current;
    const bg = bgRef.current;
    if (!row || !bg) return;

    const bounds = row.getBoundingClientRect();
    bg.style.transform = `translate(${event.clientX - bounds.left}px, ${event.clientY - bounds.top}px)`;
  };

  return (
    <div
      ref={rowRef}
      className="feature-three-single hover__reveal-item"
      onMouseMove={handleMove}
      data-aos="fade-up"
      data-aos-duration="1000"
      data-aos-delay="200"
    >
      <div className="feature-three-item d-flex justify-content-between align-items-center">
        <div className="feature-three-left d-flex align-items-center">
          <div>
            <span className="feature-three-text tw-text-605 fw-medium text-white tw-transition-3 d-inline-block tw-w-20">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <div>
            <span className="feature-three-text tw-text-605 fw-medium text-white tw-transition-3 d-inline-block">
              {item.title}
            </span>
          </div>
        </div>
        {item.date && (
          <div>
            <span className="feature-three-text tw-text-605 fw-medium text-white tw-transition-3 d-inline-block">
              {item.date}
            </span>
          </div>
        )}
      </div>
      {item.image && (
        <div
          ref={bgRef}
          className="hover__reveal-bg"
          style={{ backgroundImage: `url('${optimizedUrl(item.image, 320)}')` }}
        />
      )}
    </div>
  );
}

export default function Achievements({ achievements = [] }) {
  if (achievements.length === 0) return null;

  return (
    <div id="achievements" className="feature-three-area py-120 position-relative z-1">
      <div className="container tw-container-1800-px">
        <div className="row">
          <div className="col-xl-12">
            <div className="feature-three-wrapper hover__widget">
              {achievements.map((item, i) => (
                <RevealRow key={item.id || i} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
