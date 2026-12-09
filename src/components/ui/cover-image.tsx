import Image from "next/image";
import { cn, FALLBACK_GYM_IMAGE } from "@/lib/utils";

/** Uses next/image for whitelisted hosts and a plain <img> for any URL an owner pastes in. */
export function CoverImage({
  src,
  alt,
  sizes,
  priority,
  className,
}: {
  src: string | null | undefined;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const url = src || FALLBACK_GYM_IMAGE;
  if (url.startsWith("https://images.unsplash.com/")) {
    return <Image src={url} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover", className)} />;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={url} alt={alt} loading={priority ? "eager" : "lazy"} className={cn("absolute inset-0 size-full object-cover", className)} />;
}
