import Counter from "../../theme/counter";
import SiteImage from "../../theme/site-image";
import Skills from "../skills";
import { fillPlaceholders, splitBio, textEms } from "@/utils/profile-text";

// Template section: `.about-three-area` in index.html
export default function AboutSection({ profile, experiences = [], skills = [], projects = [] }) {
  // The template shows one large statement plus body paragraphs.
  const { statement, paragraphs } = splitBio(profile?.bio);
  const fallback = fillPlaceholders(profile?.description, profile);

  const enabledSkills = skills.filter((s) => s.is_enabled);

  // Editable under Admin > Profile. Left blank, it counts the experience entries.
  const experienceCount = profile?.experience_count?.trim() || `${experiences.length}+`;
  const experienceLabel = profile?.experience_label?.trim() || "Roles & Experience";

  return (
    <section id="about" className="about-three-area py-120 position-relative z-1">
      <div className="container tw-container-1800-px">
        <div className="about-three-top position-relative z-1">
          <div className="row justify-content-center tw-mb-21">
            <div className="col-xl-9">
              <div className="text-center">
                <h2 className="about-three-title text-heading tw-text-15">
                  {statement || fallback}
                </h2>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-xl-6">
              <div
                className="about-three-thumb w-100 tw-rounded-lg"
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay="200"
              >
                <SiteImage
                  className="w-100 tw-rounded-lg"
                  src={profile?.profile_image || "/profile.png"}
                  alt={profile?.name}
                  width={1024}
                  height={1536}
                  sizes="(min-width: 1200px) 725px, 100vw"
                />
              </div>
            </div>

            <div className="col-xl-6">
              <div
                className="about-three-right"
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay="300"
              >
                <div>
                  {paragraphs.map((text, i) => (
                    <p key={i} className="tw-text-xl tw-mb-10">{text}</p>
                  ))}
                </div>

                <div className="about-three-counter d-inline-block">
                  <div className="tw-hover-btn-wrapper d-inline-block">
                    <a
                      className="tw-btn-circle tw-hover-btn-item tw-hover-btn tw-w-160-px tw-h-160-px lh-1 d-inline-flex justify-content-center align-items-center rounded-circle position-relative overflow-hidden border border-1 border-neutral-200"
                      href="#experience"
                    >
                      <span className="d-flex flex-column justify-content-center">
                        <span
                          className="tw-btn-circle-icon text-heading tw-text-8 tw-transition-3 font-heading fw-medium"
                          style={{ "--count-ems": textEms(experienceCount) }}
                        >
                          {experienceCount}
                        </span>
                        <span className="about-three-counter-label text-heading fw-bold text-center tw-transition-3 tw-text-2xl">
                          {experienceLabel}
                        </span>
                      </span>
                      <i className="tw-btn-circle-dot bg-main-two-600"></i>
                    </a>
                  </div>
                </div>

                {/* Tech stack slides through directly beneath the circle */}
                <Skills skills={skills} />
              </div>
            </div>
          </div>

          <div className="about-three-wrap-shape d-flex justify-content-between">
            <div
              className="banner-three-counter-item tw-rounded-md position-relative"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="200"
            >
              <h2 className="banner-three-counter-title tw-text-101 fw-semibold font-heading text-heading tw-mb-2 lh-1">
                <Counter end={enabledSkills.length} duration={3} />+
              </h2>
              <p className="banner-three-counter-paragraph tw-text-lg fw-medium text-heading">
                Technologies in the stack
              </p>
            </div>
            <div
              className="banner-three-counter-item tw-rounded-md position-relative"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="300"
            >
              <h2 className="banner-three-counter-title tw-text-101 fw-semibold font-heading text-heading tw-mb-2 lh-1">
                <Counter end={projects.length} duration={2} />+
              </h2>
              <p className="banner-three-counter-paragraph tw-text-lg fw-medium text-heading">
                Projects built end to end
              </p>
            </div>
          </div>
        </div>
      </div>
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="about-three-shape position-absolute start-0 w-100"
          src="/theme/images/shapes/about-three-shape.png"
          alt=""
        />
      </div>
    </section>
  );
}
