import Image from "next/image";
import { PlaceholderImage } from "./placeholder-image";
import { Photo } from "./photo";

export function Hero({
  photoLabel,
  photo,
  image,
  heading,
  headingClassName = "text-[40px] leading-[1.15] sm:text-[54px] sm:leading-[1.1] lg:text-[64px] lg:leading-[1.06]",
}: {
  photoLabel?: string;
  photo?: { keywords: string; lock: number; alt: string; credit: string };
  image?: { src: string; alt: string };
  heading: React.ReactNode;
  headingClassName?: string;
}) {
  return (
    <section className="relative">
      {image ? (
        <div className="relative aspect-[4/5] overflow-hidden bg-surface sm:aspect-[16/9] lg:aspect-[16/6.3]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      ) : photo ? (
        <Photo
          keywords={photo.keywords}
          lock={photo.lock}
          alt={photo.alt}
          className="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[16/6.3]"
        />
      ) : (
        <PlaceholderImage
          label={photoLabel ?? ""}
          className="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[16/6.3]"
        />
      )}
      <div
        className="absolute inset-0 flex flex-col justify-end px-6 pb-10 sm:px-10 sm:pb-14"
        style={{
          backgroundImage:
            "linear-gradient(180deg, color-mix(in oklch, var(--navy) 5%, transparent) 0%, color-mix(in oklch, var(--navy) 78%, transparent) 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1280px]">
          <h1
            className={`max-w-[880px] text-pretty font-serif font-normal tracking-tight text-bg ${headingClassName}`}
          >
            {heading}
          </h1>
        </div>
      </div>
      {photo && (
        <div className="absolute right-3 bottom-2 text-[10px] text-bg/60">
          Photo: {photo.credit} / Flickr
        </div>
      )}
    </section>
  );
}
