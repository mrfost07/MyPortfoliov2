import { GoogleTagManager } from "@next/third-parties/google";
import { Inter, Space_Grotesk } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import IntroWrapper from "./components/helper/intro-wrapper";
import Navbar from "./components/navbar";
import "./css/card.scss";
import "./css/globals.scss";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata = {
  title: "Mark Renier B. Fostanes",
  description:
    "I am a passionate Software Engineer currently pursuing a degree in Computer Science at Surigao del Norte State University.",
  verification: {
    google: "OwJsVLVxEB5B46FDoCibgqwsI_i_xQe7bUrSlWNEqig",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`overflow-x-hidden ${inter.variable} ${spaceGrotesk.variable}`}>
      <body className={`${inter.className} overflow-x-hidden`}>
        <ToastContainer />
        <IntroWrapper>
          <main className="min-h-screen relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] text-white">
            <Navbar />
            {children}
            <ScrollToTop />
          </main>
          <Footer />
        </IntroWrapper>
      </body>
      <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM} />
    </html>
  );
}
