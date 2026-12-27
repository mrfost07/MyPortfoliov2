import SiteImage from "../../theme/site-image";
import { externalUrl } from "@/utils/external-url";

// Matches the card widths in the theme's .portfolio-three-item ladder, minus
// the card's 30px padding on each side.
const CARD_SIZES =
  "(min-width: 1700px) 765px, (min-width: 1500px) 720px, (min-width: 1400px) 620px, (min-width: 1200px) 520px, (min-width: 992px) 410px, calc(100vw - 84px)";

// Template section: `.portfolio-three-area` in index.html
export default function Projects({ projects = [] }) {
  const toolsOf = (project) =>
    Array.isArray(project.tools)
      ? project.tools
      : String(project.tools || "").split(",").map((t) => t.trim()).filter(Boolean);

  return (
    <section id="projects" className="portfolio-three-area py-120 position-relative z-1">
      {/* Stays put while the cards scroll over it — see overrides.css */}
      <div className="portfolio-three-shape">
        <h3 className="portfolio-three-shape-title">works</h3>
      </div>
      <div className="container tw-container-1800-px">
        <div className="row">
          <div className="col-xl-12">
            <div className="portfolio-three-wrapper position-relative z-1">
              {projects.map((project, i) => {
                // No demo or code URL means a plain card, not a link that reopens this page.
                const link = externalUrl(project.demo_url) || externalUrl(project.code_url);
                const thumb = project.image?.trim() ? (
                  <SiteImage
                    className="w-100 tw-rounded-lg"
                    src={project.image.trim()}
                    alt={project.name}
                    width={1600}
                    height={900}
                    sizes={CARD_SIZES}
                  />
                ) : (
                  <span className="d-flex align-items-center justify-content-center w-100 tw-rounded-lg bg-neutral-100 text-heading" style={{ aspectRatio: "16 / 10" }}>
                    {project.name}
                  </span>
                );
                const description = project.description?.trim();
                return (
                  // Card first in the markup so it reads card -> description when
                  // stacked; overrides.css flips every other row on desktop.
                  <div key={project.id || i} className="portfolio-three-row">
                    <div
                      className="portfolio-three-item tw-rounded-lg portfolio-wrapper"
                      data-aos="fade-up"
                      data-aos-duration="1000"
                      data-aos-delay={200 + (i % 2) * 100}
                    >
                      <div className="portfolio-three-wrap d-flex justify-content-between flex-wrap row-gap-2">
                        <div className="tw-mb-6">
                          <div>
                            <h2 className="tw-text-605 fw-medium tw-mb-4">
                              {link ? (
                                <a className="hover-text-main-two-600" href={link} target="_blank" rel="noreferrer">
                                  {project.name}
                                </a>
                              ) : (
                                project.name
                              )}
                            </h2>
                          </div>
                          <div className="portfolio-three-list portfolio-list">
                            <ul className="d-flex tw-gap-205 flex-wrap">
                              {project.role && (
                                <li>
                                  <span className="text-uppercase text-heading fw-medium position-relative z-1 d-inline-block">
                                    {project.role}
                                  </span>
                                </li>
                              )}
                              {toolsOf(project).slice(0, 4).map((tool, j) => (
                                <li key={j}>
                                  <span className="text-uppercase text-heading fw-medium position-relative z-1 d-inline-block">
                                    {tool}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        {link && (
                          <div>
                            <div className="portfolio-three-button">
                              <a
                                className="portfolio-three-btn tw-w-8 tw-h-8 lh-1 d-inline-flex justify-content-center align-items-center text-heading rounded-circle hover-bg-main-two-600 hover-text-white"
                                href={link}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`Open ${project.name}`}
                              >
                                <i className="ph ph-arrow-up-right"></i>
                              </a>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="portfolio-thumb not-hide-cursor fw-bold mb-0 tw-rounded-lg">
                        {link ? (
                          <a className="d-block tw-rounded-lg" href={link} target="_blank" rel="noreferrer">
                            {thumb}
                          </a>
                        ) : (
                          thumb
                        )}
                      </div>
                    </div>
                    {description && (
                      <div
                        className="portfolio-three-desc"
                        data-aos="fade-up"
                        data-aos-duration="1000"
                        data-aos-delay="300"
                      >
                        <p className="portfolio-three-desc-text text-heading mb-0">{description}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
