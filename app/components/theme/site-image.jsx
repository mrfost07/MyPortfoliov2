import Image from "next/image";
import { isOptimizable } from "@/utils/image-source";

// Uploads arrive at full resolution (up to 5MB). This serves them resized and
// lazy-loaded, and falls back to a plain lazy <img> for hosts next/image
// isn't configured for.
export default function SiteImage({ src, alt = "", priority = false, sizes, ...props }) {
  if (isOptimizable(src)) {
    return <Image src={src} alt={alt} priority={priority} sizes={sizes} {...props} />;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" {...props} />
  );
}
