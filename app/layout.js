import { GoogleTagManager } from "@next/third-parties/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "@phosphor-icons/web/regular";
import "@phosphor-icons/web/bold";
import "@phosphor-icons/web/fill";
import { getProfile } from "@/utils/data-fetch";
import { fillPlaceholders } from "@/utils/profile-text";
import Header from "./components/theme/header";
import BackToTop from "./components/theme/back-to-top";
import ThemeInit from "./components/theme/theme-init";
import Preloader from "./components/theme/preloader";
import "./css/globals.scss";

// Pages are prebuilt and refreshed in the background at most once a minute, so
// visitors never wait on the database. Admin edits show up within about a minute.
// force-static is what allows that alongside the uncached Supabase reads.
export const dynamic = "force-static";
export const revalidate = 60;

// The layout also wraps /admin and the error pages, which must still render
// when the database is down. The homepage itself handles that case.
const profileOrNull = () => getProfile().catch(() => null);

export async function generateMetadata() {
  const profile = await profileOrNull();

  return {
    title: profile?.name
      ? `${profile.name}${profile.designation ? ` — ${profile.designation}` : ""}`
      : "Portfolio",
    description: profile?.bio || fillPlaceholders(profile?.description, profile) || "",
    verification: {
      google: "OwJsVLVxEB5B46FDoCibgqwsI_i_xQe7bUrSlWNEqig",
    },
  };
}

export default async function RootLayout({ children }) {
  const profile = await profileOrNull();

  return (
    <html lang="en">
      {/* precedence hands these to React's stylesheet manager. As plain tags
          they are matched one by one on load, and the line break Netlify adds
          to <head> makes that fail (error #418). Order still matters. */}
      <head>
        <link rel="stylesheet" href="/theme/css/bootstrap.min.css" precedence="theme" />
        <link rel="stylesheet" href="/theme/css/swiper-bundle.css" precedence="theme" />
        <link rel="stylesheet" href="/theme/css/magnific-popup.css" precedence="theme" />
        <link rel="stylesheet" href="/theme/css/aos.css" precedence="theme" />
        <link rel="stylesheet" href="/theme/css/main.css" precedence="theme" />
        <link rel="stylesheet" href="/theme/css/overrides.css" precedence="theme" />
      </head>
      <body>
        <Preloader />
        <ThemeInit />
        <ToastContainer />
        <Header profile={profile} />
        {children}
        <BackToTop />
      </body>
      {/* Without an id this still injects gtm.js and 404s, so only mount it
          when a container is actually configured. */}
      {process.env.NEXT_PUBLIC_GTM && (
        <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM} />
      )}
    </html>
  );
}
