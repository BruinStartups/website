import Image from "next/image";
import Link from "next/link";
import { basePath } from "@/lib/base-path";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/about", label: "About" },
      { href: "/programs", label: "Programs" },
      { href: "/events", label: "Events" },
      { href: "/portfolio", label: "Portfolio" },
    ],
  },
  {
    title: "Partner",
    links: [
      { href: "/sponsors", label: "Sponsorship" },
      { href: "/blog", label: "Blog" },
    ],
  },
  {
    title: "Connect",
    links: [
      { href: "/join", label: "Join" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-dark-2 px-6 pt-16 pb-8 text-dark-text sm:px-10">
      <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 sm:gap-10">
        <div className="col-span-2 sm:col-span-1">
          <Image
            src={`${basePath}/textmark-split.svg`}
            alt="Bruin Startups"
            width={200}
            height={28}
            className="mb-3.5 h-8 w-auto max-w-full brightness-0 invert"
          />
          <p className="max-w-[280px] text-[13.5px] leading-relaxed text-dark-text-strong">
            A community of student founders, builders, and innovators at
            UCLA.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <div className="mb-4 text-[11.5px] font-bold tracking-wider text-dark-text-faint uppercase">
              {col.title}
            </div>
            <div className="flex flex-col gap-2.75">
              {col.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-dark-text-strong hover:text-bg"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-12 max-w-[1280px] border-t border-dark-border pt-6 text-[12.5px] text-dark-text-faint">
        © 2026 Bruin Startups · UCLA
      </div>
    </footer>
  );
}
