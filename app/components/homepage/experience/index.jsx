"use client";
import SectionHeading from "../../helper/section-heading";
import { TimelineItem } from "../../helper/timeline";

export default function Experience({ experiences }) {
  return (
    <section id="experience" className="section border-t border-[var(--border-subtle)]">
      <SectionHeading eyebrow="Career" title="Experience" />
      <div className="max-w-2xl">
        {experiences.map((exp, index) => (
          <TimelineItem
            key={exp.id}
            title={exp.title}
            subtitle={exp.company}
            duration={exp.duration}
            description={exp.description}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
