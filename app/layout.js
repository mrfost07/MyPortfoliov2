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

export async function generateMetadata() {
  const profile = await getProfile();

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
  const profile = await getProfile();

  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/theme/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/theme/css/swiper-bundle.css" />
        <link rel="stylesheet" href="/theme/css/magnific-popup.css" />
        <link rel="stylesheet" href="/theme/css/aos.css" />
        <link rel="stylesheet" href="/theme/css/main.css" />
        <link rel="stylesheet" href="/theme/css/overrides.css" />
        {/* Hero portrait: start fetching in the document head so it's decoded
            before the intro curtain lifts. */}
        {profile?.profile_image && (
          <link rel="preload" as="image" href={profile.profile_image} fetchPriority="high" />
        )}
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
