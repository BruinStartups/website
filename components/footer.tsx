"use client";

import Image from "next/image";
import Link from "next/link";
import { basePath } from "@/lib/base-path";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/team", label: "Team" },
      { href: "/blog", label: "Blog" },
    ],
  },
  {
    title: "Network",
    links: [
      { href: "/network", label: "Network" },
      { href: "/intern", label: "Intern Class" },
    ],
  },
  {
    title: "Partner",
    links: [{ href: "/sponsors", label: "Sponsorship" }],
  },
  {
    title: "Connect",
    links: [
      { href: "/network#join", label: "Join" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

const socials = [
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-4 w-4"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="bg-dark-2 text-dark-text">
      <div className="px-6 pt-16 pb-10 sm:px-10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-10 sm:flex-row sm:justify-between">
          <div className="max-w-[280px]">
            <Image
              src={`${basePath}/textmark-split.svg`}
              alt="Bruin Startups"
              width={200}
              height={28}
              className="mb-3.5 h-8 w-auto max-w-full brightness-0 invert"
            />
            <p className="mb-5 text-[13.5px] leading-relaxed text-dark-text-strong">
              The network connecting every UCLA student, founder,
              organization, and startup.
            </p>
            <div className="flex items-center gap-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="cursor-pointer text-dark-text-faint transition-colors hover:text-bg"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:flex sm:gap-14">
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
        </div>
      </div>

      <div className="relative h-[45vh] min-h-[320px] overflow-hidden">
        <div
          className="pointer-events-none absolute top-0 right-0 h-full w-[52%] select-none"
          style={{
            clipPath: "polygon(100% 0%, 100% 100%, 38% 100%)",
            backgroundImage:
              "linear-gradient(135deg, color-mix(in oklch, var(--accent) 20%, transparent) 0%, transparent 72%)",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-[72%] w-[40%] select-none"
          style={{
            clipPath: "polygon(0% 100%, 62% 100%, 0% 15%)",
            backgroundImage:
              "linear-gradient(205deg, var(--dark-border) 0%, color-mix(in oklch, var(--dark-border) 35%, var(--dark-2)) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 bottom-0 h-[38%] w-[20%] select-none"
          style={{
            clipPath: "polygon(100% 100%, 100% 0%, 0% 100%)",
            backgroundImage:
              "linear-gradient(320deg, color-mix(in oklch, var(--accent) 18%, transparent) 0%, transparent 80%)",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-[8%] left-[18%] h-[30%] w-[22%] select-none"
          style={{
            clipPath: "polygon(0% 0%, 100% 18%, 72% 100%, 0% 76%)",
            backgroundImage:
              "linear-gradient(160deg, color-mix(in oklch, var(--accent) 14%, transparent) 0%, transparent 75%)",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-[42%] left-[4%] h-[16%] w-[11%] select-none"
          style={{
            clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
            backgroundImage:
              "linear-gradient(200deg, var(--dark-border) 0%, color-mix(in oklch, var(--dark-border) 20%, var(--dark-2)) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay select-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto flex h-full max-w-[1280px] flex-col justify-end gap-3 px-6 pb-8 text-[12.5px] text-dark-text-faint sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <span>© 2026 Bruin Startups · UCLA</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex w-fit cursor-pointer items-center gap-1.5 border-none bg-transparent p-0 text-[12.5px] text-dark-text-faint transition-colors hover:text-bg"
          >
            Back to top
            <span aria-hidden>↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
