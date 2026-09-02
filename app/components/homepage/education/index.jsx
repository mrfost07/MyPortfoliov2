// Built from the template's `.feature-three` row rhythm, on the light surface
// so it doesn't stack two black sections back to back.
export default function Education({ educations = [] }) {
  if (educations.length === 0) return null;

  return (
    <section id="education" className="education-three-area py-120 position-relative z-1">
      <div className="container tw-container-1800-px">
        <div className="row justify-content-center tw-mb-15">
          <div className="col-xl-9">
            <div className="text-center">
              <h2 className="about-three-title text-heading tw-text-15">Education</h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-xl-12">
            <div className="education-three-wrapper">
              {educations.map((item, i) => (
                <div
                  key={item.id || i}
                  className="education-three-single"
                  data-aos="fade-up"
                  data-aos-duration="1000"
                  data-aos-delay={200 + i * 100}
                >
                  <div className="education-three-item d-flex justify-content-between align-items-center flex-wrap row-gap-3">
                    <div className="d-flex align-items-center tw-gap-14">
                      <div>
                        <span className="tw-text-605 fw-medium text-heading d-inline-block tw-w-20">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div>
                        <h3 className="tw-text-605 fw-medium text-heading tw-mb-2">{item.title}</h3>
                        {item.institution && (
                          <div className="portfolio-list portfolio-three-list">
                            <ul className="d-flex tw-gap-205 flex-wrap">
                              <li>
                                <span className="text-uppercase text-heading fw-medium position-relative z-1 d-inline-block">
                                  {item.institution}
                                </span>
                              </li>
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                    {item.duration && (
                      <div>
                        <span className="tw-text-605 fw-medium text-heading d-inline-block">
                          {item.duration}
                        </span>
                      </div>
                    )}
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
