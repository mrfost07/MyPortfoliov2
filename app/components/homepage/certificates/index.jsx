"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import SiteImage from "../../theme/site-image";

// Template section: `.testimonial-three-area` slider in index.html
export default function Certificates({ certificates = [] }) {
  if (certificates.length === 0) return null;

  return (
    <section id="certificates" className="testimonial-three-area pt-120 tw-pb-22">
      <div className="container tw-container-1800-px">
        <div className="row justify-content-center tw-mb-21">
          <div className="col-xl-10">
            <div className="text-center">
              <h2 className="testimonial-three-title text-heading tw-text-15">
                Certifications and training that back the work — each one earned
                on the way to shipping something real.
              </h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-xl-12">
            <div className="testimonial-three-slider position-relative z-1">
              <Swiper
                modules={[Autoplay, Pagination]}
                slidesPerView={1}
                spaceBetween={24}
                loop={certificates.length > 1}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                pagination={{ clickable: true }}
              >
                {certificates.map((item, i) => (
                  <SwiperSlide key={item.id || i}>
                    <div className="testimonial-three-wrapper d-flex align-items-center tw-gap-9 tw-rounded-lg tw-mb-705">
                      {item.image && (
                        <div className="testimonial-three-thumb position-relative z-1">
                          <SiteImage
                            className="w-100 h-100 tw-rounded-lg"
                            src={item.image}
                            alt={item.title}
                            width={1400}
                            height={990}
                            sizes="(min-width: 992px) 380px, 100vw"
                          />
                        </div>
                      )}
                      <div className="testimonial-three-content w-100">
                        <div className="d-flex align-items-center justify-content-between tw-mb-16">
                          <div>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/theme/images/icons/testimonial-three-icon.svg" alt="" />
                          </div>
                          {item.date && (
                            <div className="testimonial-three-review">
                              <span className="text-heading tw-text-lg">{item.date}</span>
                            </div>
                          )}
                        </div>
                        {item.description && (
                          <div className="tw-mb-15">
                            <p className="testimonial-three-paragraph text-heading tw-text-2xl fw-semibold">
                              {item.description}
                            </p>
                          </div>
                        )}
                        <div>
                          <h2 className="tw-text-2xl fw-medium">{item.title}</h2>
                          {item.issuer && <p className="tw-text-lg">{item.issuer}</p>}
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
