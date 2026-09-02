// Template section: `.service-three-area` (black) in index.html
export default function Experience({ experiences = [] }) {
  return (
    <section id="experience" className="service-three-area bg-black pt-120 tw-pb-15">
      <div className="container tw-container-1800-px">
        <div className="row">
          <div className="col-12">
            <div className="service-three-wrapper">
              {experiences.map((item, i) => (
                <div
                  key={item.id || i}
                  className={`service-three-single ${i % 2 === 1 ? "ms-auto" : ""}`}
                  data-aos={i % 2 === 1 ? "fade-left" : "fade-right"}
                  data-aos-duration="2000"
                  data-aos-delay={200 + i * 100}
                >
                  <div className="service-three-item d-flex justify-content-between align-items-center">
                    <div className="service-three-content d-flex tw-gap-14">
                      <div>
                        <span className="service-three-number text-white tw-text-xl d-inline-flex align-items-center tw-gap-3 lh-1 tw-mt-5 tw-transition-3">
                          {String(i + 1).padStart(2, "0")}
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img className="tw-transition-3" src="/theme/images/icons/service-three-arrow.svg" alt="" />
                        </span>
                      </div>
                      <div>
                        <div>
                          <h2 className="service-three-title tw-text-15 text-white tw-mb-4">
                            {item.title}
                          </h2>
                        </div>
                        <div className="portfolio-list portfolio-two-list">
                          <ul className="d-flex tw-gap-205 flex-wrap">
                            {item.company && (
                              <li>
                                <span className="text-uppercase text-white tw-text-sm fw-medium position-relative z-1 d-inline-block">
                                  {item.company}
                                </span>
                              </li>
                            )}
                            {item.duration && (
                              <li>
                                <span className="text-uppercase text-white tw-text-sm fw-medium position-relative z-1 d-inline-block">
                                  {item.duration}
                                </span>
                              </li>
                            )}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
