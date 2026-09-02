"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nameParts } from "@/utils/profile-text";

// Name set in two tones, the way the reference logo is a mark plus wordmark.
function Wordmark({ profile, invert = false }) {
    const { lead, trail } = nameParts(profile);

    return (
        <span className={`site-logo font-heading fw-bold ${invert ? "site-logo-invert" : ""}`}>
            <span className="site-logo-dark">{lead}</span>
            {trail && <span className="site-logo-light">{trail}</span>}
        </span>
    );
}

const NAV_LINKS = [
    { href: "#about", label: "About Me" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Works" },
    { href: "#achievements", label: "Achievements" },
    { href: "#education", label: "Education" },
    { href: "#certificates", label: "Certificates" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
];

const socialLinks = (profile) => [
    { href: profile?.github, icon: "ph-github-logo", label: "GitHub" },
    { href: profile?.linkedin, icon: "ph-linkedin-logo", label: "LinkedIn" },
    { href: profile?.facebook, icon: "ph-facebook-logo", label: "Facebook" },
    { href: profile?.twitter, icon: "ph-x-logo", label: "X" },
    { href: profile?.stackoverflow, icon: "ph-stack-overflow-logo", label: "Stack Overflow" },
].filter((s) => s.href);

export default function Header({ profile }) {
    const pathname = usePathname();
    const [opened, setOpened] = useState(false);
    const [stuck, setStuck] = useState(false);

    // The offcanvas is fixed and covers the page — lock the body behind it.
    useEffect(() => {
        document.body.style.overflow = opened ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [opened]);

    // "02. Sticky Js" from assets/js/main.js — .header gains `fixed-header`
    // once you're 260px down.
    useEffect(() => {
        const onScroll = () => setStuck(window.scrollY >= 260);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    if (pathname?.startsWith("/admin")) return null;

    const socials = socialLinks(profile);

    return (
        <>
            {/* ==================== Offcanvas Menu ==================== */}
            <div className={`tw-offcanvas-2-area p-relative ${opened ? "opened" : ""}`}>
                <div className="tw-offcanvas-2-bg is-left left-box"></div>
                <div className="tw-offcanvas-2-bg is-right right-box d-none d-md-block"></div>
                <div className="tw-offcanvas-2-wrapper">
                    <div className="tw-offcanvas-2-left left-box">
                        <div className="tw-offcanvas-2-left-wrap d-flex justify-content-between align-items-center">
                            <div className="twoffcanvas__logo">
                                <Link className="logo-1 tw-text-3xl" href="/">
                                    <Wordmark profile={profile} invert />
                                </Link>
                            </div>
                            <div className="tw-offcanvas-2-close d-md-none text-end">
                                <button className="tw-offcanvas-2-close-btn" onClick={() => setOpened(false)}>
                                    <span className="text"><span className="text-white">close</span></span>
                                    <span className="d-inline-block">
                                        <span><i className="ph-bold ph-x text-white"></i></span>
                                    </span>
                                </button>
                            </div>
                        </div>
                        <div className="tw-main-menu-mobile menu-hover-active counter-row">
                            <nav>
                                <ul>
                                    {NAV_LINKS.map(({ href, label }) => (
                                        <li key={href}>
                                            <a href={href} onClick={() => setOpened(false)}>{label}</a>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        </div>
                    </div>

                    <div className="tw-offcanvas-2-right right-box d-none d-md-block p-relative">
                        <div className="tw-offcanvas-2-close text-end">
                            <button className="tw-offcanvas-2-close-btn" onClick={() => setOpened(false)}>
                                <span className="text"><span>close</span></span>
                                <span className="d-inline-block">
                                    <span>
                                        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M9.80859 9.80762L28.1934 28.1924" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M9.80859 28.1924L28.1934 9.80761" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                </span>
                            </button>
                        </div>
                        <div className="tw-offcanvas-2-right-inner d-flex flex-column justify-content-between h-100">
                            <div className="twoffcanvas__contact-info">
                                <div className="twoffcanvas__contact-title">
                                    <h5 className="text-white">Contact me</h5>
                                </div>
                                <ul>
                                    {profile?.address && (
                                        <li>
                                            <span className="text-main-two-600 tw-text-xl"><i className="ph ph-map-pin-line"></i></span>
                                            <span className="text-white">{profile.address}</span>
                                        </li>
                                    )}
                                    {profile?.email && (
                                        <li>
                                            <span className="text-main-two-600 tw-text-xl"><i className="ph ph-envelope"></i></span>
                                            <a className="text-white" href={`mailto:${profile.email}`}>{profile.email}</a>
                                        </li>
                                    )}
                                    {profile?.phone && (
                                        <li>
                                            <span className="text-main-two-600 tw-text-xl"><i className="ph ph-phone-call"></i></span>
                                            <a className="text-white" href={`tel:${profile.phone}`}>{profile.phone}</a>
                                        </li>
                                    )}
                                </ul>
                            </div>
                            <div className="footer-social">
                                <ul className="tw-gap-2">
                                    {socials.map(({ href, icon, label }) => (
                                        <li key={label}>
                                            <a href={href} target="_blank" rel="noreferrer">
                                                <span className="active-media d-flex align-items-center tw-gap-1">
                                                    {label} <i className="ph ph-arrow-bend-up-right"></i>
                                                </span>
                                                <span className="hover-media"><i className={`ph ${icon}`}></i></span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ==================== Header ==================== */}
            <header className={`header header-two header-three tw-transition-all tw-z-99 position-relative ${stuck ? "fixed-header" : ""}`}>
                <div className="container tw-container-1800-px">
                    <nav className="d-flex align-items-center justify-content-between position-relative">
                        <div className="header-three-logo tw-rounded-md">
                            <Link href="/" className="link tw-text-3xl">
                                <Wordmark profile={profile} />
                            </Link>
                        </div>

                        <div className="header-three-social d-none d-lg-block">
                            <ul className="d-flex tw-gap-205">
                                {socials.map(({ href, icon, label }) => (
                                    <li key={label}>
                                        <a
                                            className="tw-w-13 tw-h-13 lh-1 d-inline-flex justify-content-center align-items-center text-heading tw-text-xl tw-rounded-md"
                                            href={href}
                                            target="_blank"
                                            rel="noreferrer"
                                            aria-label={label}
                                        >
                                            <i className={`ph-bold ${icon}`}></i>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="header-right d-flex align-items-center tw-gap-705">
                            <div className="header-three-menu">
                                <button
                                    className="tw-offcanvas-open-btn tw-w-13 tw-h-13 lh-1 d-inline-flex justify-content-center align-items-center tw-transition-3 tw-rounded-md"
                                    onClick={() => setOpened(true)}
                                    aria-label="Open menu"
                                >
                                    <span>
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img className="tw-transition-3" src="/theme/images/icons/header-three-toggle.svg" alt="toggle" />
                                    </span>
                                </button>
                            </div>

                            {profile?.resume && (
                                <div className="header-three-button d-none d-md-block">
                                    <a
                                        className="tw-hover-btn bg-black text-white fw-bold tw-py-4 tw-px-10 d-inline-block hover-text-white text-uppercase tw-rounded-md"
                                        href={profile.resume}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        download cv
                                        <span className="tw-hover-btn-circle-dot bg-main-two-600"></span>
                                    </a>
                                </div>
                            )}
                        </div>
                    </nav>
                </div>
            </header>
        </>
    );
}
