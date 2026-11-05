import Link from "next/link";
import { Reveal } from "./reveal";

export function CtaSection({
  heading,
  description,
  actions,
}: {
  heading: React.ReactNode;
  description?: React.ReactNode;
  actions: React.ReactNode;
}) {
  return (
    <section className="bg-dark px-6 py-18 sm:px-10 sm:py-22">
      <Reveal className="mx-auto max-w-[800px] text-center">
        <h2 className="mb-4.5 text-pretty text-[26px] font-serif font-normal tracking-tight text-bg sm:text-[32px]">
          {heading}
        </h2>
        {description && (
          <p className="mx-auto mb-8.5 max-w-[520px] text-base leading-relaxed text-dark-text">
            {description}
          </p>
        )}
        <div className="flex flex-wrap justify-center gap-3.5">{actions}</div>
      </Reveal>
    </section>
  );
}

export function LightButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-block bg-bg px-6.5 py-3.5 text-[14.5px] font-bold text-dark transition-all duration-200 hover:-translate-y-0.5 hover:bg-dark-text-strong"
    >
      {children}
    </Link>
  );
}

export function OutlineButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-block border border-dark-text-faint bg-transparent px-6.5 py-3.5 text-[14.5px] font-bold text-bg transition-all duration-200 hover:-translate-y-0.5 hover:border-bg hover:bg-bg/10"
    >
      {children}
    </Link>
  );
}
