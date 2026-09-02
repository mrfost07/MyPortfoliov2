import { skillsImage } from "@/utils/skill-image";

// Sits directly under the "N+ Roles & Experience" circle in the about column.
// Two identical tracks slide continuously, so the loop has no seam.
export default function Skills({ skills = [] }) {
  const enabled = skills.filter((s) => s.is_enabled);
  if (enabled.length === 0) return null;

  const Tile = ({ skill }) => {
    const icon = skillsImage(skill.name);
    return (
      <div className="skills-slide-item d-flex flex-column align-items-center justify-content-center tw-gap-2">
        {icon?.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={icon.src} alt={skill.name} width={38} height={38} />
        ) : (
          <span className="skills-slide-fallback font-heading fw-bold">
            {skill.name.charAt(0)}
          </span>
        )}
        <span className="tw-text-sm fw-medium text-heading text-center">{skill.name}</span>
      </div>
    );
  };

  return (
    <div id="skills" className="skills-slide tw-mt-10">
      <h4 className="tw-text-lg fw-semibold text-heading tw-mb-4">The stack I build with</h4>
      <div className="skills-slide-viewport">
        <div className="theme-marquee-track">
          {enabled.map((skill, i) => (
            <Tile key={`a-${skill.id || i}`} skill={skill} />
          ))}
          {enabled.map((skill, i) => (
            <Tile key={`b-${skill.id || i}`} skill={skill} />
          ))}
        </div>
      </div>
    </div>
  );
}
