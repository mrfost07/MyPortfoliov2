"use client";
import SectionHeading from "../../helper/section-heading";
import { TimelineItem } from "../../helper/timeline";

export default function Education({ educations }) {
  return (
    <section id="education" className="section border-t border-[var(--border-subtle)]">
      <SectionHeading eyebrow="Academic" title="Education" />
      <div className="max-w-2xl">
        {educations.map((edu, index) => (
          <TimelineItem
            key={edu.id}
            title={edu.title}
            subtitle={edu.institution}
            duration={edu.duration}
            description={edu.description}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
