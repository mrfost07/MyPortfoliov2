import Counter from "../../theme/counter";
import SiteImage from "../../theme/site-image";
import { fillPlaceholders, heroWord, longestWordEms, splitBio, textFit } from "@/utils/profile-text";

// Outlined letters stop being readable at the size long text shrinks to.
const LONG_HEADLINE = 160;

// Template section: `.banner-three-area` in index.html
export default function HeroSection({ profile, projects = [], skills = [], certificates = [], achievements = [] }) {
  // Starred in the admin ("Hero list"). Falls back to the first few enabled
  // skills so the card is never empty before anything is starred.
  const enabled = skills.filter((s) => s.is_enabled);
  const starred = enabled.filter((s) => s.show_in_hero);
  const highlights = (starred.length > 0 ? starred : enabled).slice(0, 6);
  const intro = fillPlaceholders(profile?.description, profile);
  const headline = splitBio(profile?.bio).headline || intro;
  const word = heroWord(profile);

  return (
    <section className="banner-three-area">
      <div className="container tw-container-1800-px">
        <div className="row">
          <div className="col-xl-12">
            <div
              className="banner-three-wrapper position-relative z-1"
              style={{ "--word-ems": longestWordEms(word) }}
            >
              <h1 className="banner-three-title text-black tw-mb-30">{word}</h1>

              <div className="banner-three-wrap d-flex justify-content-between align-items-end position-relative z-1">
                {/* Left — intro + what I do */}
                <div
                  className="banner-three-left tw-rounded-lg"
                  data-aos="fade-up"
                  data-aos-duration="1000"
                  data-aos-delay="200"
                >
                  <h2
                    className="banner-three-left-title tw-text-3xl tw-mb-6"
                    style={{ "--fit": textFit(intro) }}
                  >
                    {intro}
                  </h2>
                  {highlights.length > 0 && (
                    <div className="banner-three-list">
                      <ul>
                        {highlights.map((skill) => (
                          <li
                            key={skill.id}
                            className="tw-text-lg fw-medium d-inline-flex align-items-center tw-gap-2 tw-mb-4"
                          >
                            <span>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src="/theme/images/icons/banner-three-pluse.svg" alt="" />
                            </span>
                            {skill.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Centre — portrait, headline and CTA stacked in that order, so
                    the headline starts where the photo ends at any length */}
                <div className="banner-three-center text-center">
                  <div className="banner-three-stage position-relative">
                    {profile?.profile_image && (
                      <div className="banner-three-man">
                        <SiteImage
                          src={profile.profile_image}
                          alt={profile.name}
                          width={1024}
                          height={1536}
                          sizes="(min-width: 1600px) 705px, 46vw"
                          priority
                        />
                      </div>
                    )}
                    <div className="banner-three-line-shape position-absolute start-50 translate-middle-x z-n1">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/theme/images/shapes/banner-three-shape.png" alt="" />
                    </div>
                    <div className="banner-three-carcel-shape">
                      <div><span></span></div>
                    </div>
                  </div>

                  <div
                    className="banner-three-copy"
                    data-aos="fade-up"
                    data-aos-duration="1000"
                    data-aos-delay="200"
                  >
                    <h3
                      className={`banner-three-center-title${headline.length > LONG_HEADLINE ? " is-long" : ""}`}
                      style={{ "--fit": textFit(headline) }}
                    >
                      {headline}
                    </h3>
                    <div className="banner-three-button">
                      <a
                        className="tw-hover-btn bg-black text-white fw-bold tw-py-4 tw-px-10 d-inline-block hover-text-white text-uppercase tw-rounded-lg"
                        href="#projects"
                      >
                        view projects
                        <span className="tw-hover-btn-circle-dot bg-main-two-600"></span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right — live counts from the database */}
                <div
                  className="banner-three-right tw-rounded-lg"
                  data-aos="fade-up"
                  data-aos-duration="1000"
                  data-aos-delay="300"
                >
                  <div className="banner-three-counter-item tw-rounded-md tw-mb-4 position-relative">
                    <h4 className="banner-three-counter-title tw-text-101 fw-semibold font-heading text-heading tw-mb-2 lh-1">
                      <Counter end={projects.length} duration={2} />+
                    </h4>
                    <p className="banner-three-counter-paragraph tw-text-lg fw-medium text-heading">
                      Projects Shipped
                    </p>
                  </div>

                  <div className="banner-three-counter-item tw-rounded-md tw-mb-4 ms-auto bg-black">
                    <h4 className="banner-three-counter-title tw-text-101 fw-semibold font-heading text-white tw-mb-2 lh-1">
                      <Counter end={certificates.length} duration={3} />+
                    </h4>
                    <p className="banner-three-counter-paragraph tw-text-lg fw-medium text-white">
                      Certificates Earned
                    </p>
                  </div>

                  <div className="banner-three-counter-item tw-rounded-md tw-mb-4">
                    {achievements.length > 0 && (
                      <div className="d-flex align-items-center tw-mb-2">
                        {achievements.slice(0, 4).map((item, i) => (
                          <div
                            key={item.id || i}
                            className={`tw-w-9 tw-h-9 rounded-circle overflow-hidden tw-duration-300 hover-scale-2 tw-hover-z-9 position-relative border border-2 border-white ${i === 0 ? "z-1" : "tw--ms-16-px z-1"}`}
                          >
                            <SiteImage
                              src={item.image || "/profile.png"}
                              alt={item.title}
                              width={36}
                              height={36}
                              className="w-100 h-100 object-fit-cover"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                    <h4 className="banner-three-counter-title tw-text-101 fw-semibold font-heading text-heading tw-mb-2 lh-1">
                      <Counter end={achievements.length} duration={3} />+
                    </h4>
                    <p className="banner-three-counter-paragraph tw-text-lg fw-medium text-heading">
                      Awards and Recognitions
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
