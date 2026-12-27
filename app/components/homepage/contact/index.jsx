import SiteImage from "../../theme/site-image";
import ContactForm from "./contact-form";

// Template section: `.footer-three-area` — the contact form doubles as the
// site footer in this design.
const socialLinks = (profile) => [
  { href: profile?.github, icon: "ph-github-logo", label: "GitHub" },
  { href: profile?.linkedin, icon: "ph-linkedin-logo", label: "LinkedIn" },
  { href: profile?.facebook, icon: "ph-facebook-logo", label: "Facebook" },
  { href: profile?.twitter, icon: "ph-x-logo", label: "X" },
].filter((s) => s.href);

const QUICK_LINKS = [
  { href: "#about", label: "About Me" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Works" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function ContactSection({ profile }) {
  const socials = socialLinks(profile);

  return (
    <section id="contact" className="footer-three-area pt-120 tw-pb-10 position-relative z-1">
      <div className="container tw-container-1800-px">
        <div className="row justify-content-between pb-120">
          <div className="col-xl-5 col-lg-6">
            <div
              className="footer-three-top-left tw-me-25"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="200"
            >
              <div className="tw-mb-9">
                <h2 className="tw-text-15 text-white">
                  Let&rsquo;s create something meaningful
                </h2>
              </div>

              <div className="d-inline-flex align-items-center tw-gap-6 tw-mb-10 flex-wrap">
                {profile?.email && (
                  <a
                    className="tw-text-2xl fw-medium text-main-600 hover-underline hover-text-white"
                    href={`mailto:${profile.email}`}
                  >
                    {profile.email}
                  </a>
                )}
                {profile?.email && profile?.phone && (
                  <span className="tw-text-2xl fw-medium text-main-600">{"//"}</span>
                )}
                {profile?.phone && (
                  <a
                    className="tw-text-2xl fw-medium text-main-600 hover-underline hover-text-white"
                    href={`tel:${profile.phone}`}
                  >
                    {profile.phone}
                  </a>
                )}
              </div>

              <div className="footer-three-top-info tw-p-705 tw-rounded-lg d-flex tw-gap-6">
                <div className="footer-three-top-thumb tw-w-160-px">
                  <SiteImage
                    className="tw-rounded-lg w-100"
                    src={profile?.profile_image || "/profile.png"}
                    alt={profile?.name}
                    width={1024}
                    height={1536}
                    sizes="160px"
                  />
                </div>
                <div className="footer-three-top-content d-flex justify-content-between flex-column">
                  <div>
                    <h3 className="tw-text-xl text-white tw-mb-2">{profile?.name}</h3>
                    <p className="text-white">{profile?.designation}</p>
                    {profile?.address && (
                      <p className="text-white tw-text-sm tw-mt-2">{profile.address}</p>
                    )}
                  </div>
                  <div className="footer-three-social">
                    <ul className="d-flex align-items-center tw-gap-1">
                      {socials.map(({ href, icon, label }) => (
                        <li key={label}>
                          <a
                            className="tw-w-11 tw-h-101 lh-1 d-inline-flex align-items-center justify-content-center tw-rounded-lg tw-text-xl text-heading hover-bg-main-600 hover-text-heading"
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={label}
                          >
                            <i className={`ph ${icon}`}></i>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-xl-6 col-lg-6">
            <div
              className="footer-three-form"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="300"
            >
              <ContactForm />
            </div>
          </div>
        </div>
      </div>

      <div className="footer-three-border tw-px-18 tw-mb-10">
        <div className="container-fluid gx-0">
          <div className="row">
            <div className="col-xl-12">
              <div className="footer-three-middile d-flex align-items-center justify-content-between">
                <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                  <h4 className="tw-text-2xl text-white tw-mb-2">Quick Links</h4>
                  <ul className="d-flex tw-gap-2 flex-wrap">
                    {QUICK_LINKS.map(({ href, label }, i) => (
                      <li key={href}>
                        <a className="tw-text-lg text-white" href={href}>
                          {label}{i < QUICK_LINKS.length - 1 ? "," : ""}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
                  <a
                    className="footer-three-back-to-top tw-w-170 tw-h-170 lh-1 d-inline-flex justify-content-center align-items-center bg-main-two-600 text-white tw-text-3xl rounded-circle"
                    href="#top"
                    aria-label="Back to top"
                  >
                    <i className="ph ph-arrow-up"></i>
                  </a>
                </div>
                <div className="text-lg-end" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">
                  <h4 className="tw-text-2xl text-white tw-mb-2">{profile?.name}</h4>
                  <p className="tw-text-lg text-white">
                    © {new Date().getFullYear()} {profile?.name}. All rights reserved
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="container tw-container-1800-px">
          <div className="row">
            <div className="col-xl-12">
              <div className="footer-three-bottom">
                <h5 className="footer-three-bottom-title text-white">{profile?.name}</h5>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="position-absolute top-0 start-0 z-n1"
          src="/theme/images/shapes/footer-three-bg-shape.png"
          loading="lazy"
          alt=""
        />
      </div>
    </section>
  );
}
