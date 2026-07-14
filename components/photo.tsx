import Image from "next/image";

export function Photo({
  keywords,
  lock,
  alt,
  className = "",
}: {
  keywords: string;
  lock: number;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-surface ${className}`}>
      <Image
        src={`https://loremflickr.com/1200/900/${keywords}?lock=${lock}`}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  );
}
