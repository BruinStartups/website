"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { basePath } from "@/lib/base-path";

const navLinks = [
  { href: "/team", label: "Team" },
  { href: "/network", label: "Network" },
  { href: "/intern", label: "Intern" },
  { href: "/blog", label: "Blog" },
  { href: "/sponsors", label: "Sponsors" },
];

const heroPaths = new Set([
  "/",
  "/team",
  "/network",
  "/intern",
  "/blog",
  "/contact",
  "/sponsors",
]);

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hasHero = heroPaths.has(pathname);
  const solid = scrolled || open || !hasHero;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? "border-b border-border bg-bg/94 backdrop-blur-sm"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-6 py-5 sm:px-10">
        <Link href="/" className="flex items-center">
          <Image
            src={`${basePath}/textmark-split.svg`}
            alt="Bruin Startups"
            width={200}
            height={28}
            className={`h-9 w-auto transition-all duration-300 ${
              solid ? "" : "brightness-0 invert"
            }`}
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors duration-300 ${
                pathname === link.href
                  ? solid
                    ? "font-bold text-ink"
                    : "font-bold text-bg"
                  : solid
                    ? "font-semibold text-ink-secondary"
                    : "font-semibold text-bg/90"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4.5 lg:flex">
          <Link
            href="/contact"
            className={`text-sm transition-colors duration-300 ${
              pathname === "/contact"
                ? solid
                  ? "font-bold text-ink"
                  : "font-bold text-bg"
                : solid
                  ? "font-semibold text-ink-secondary"
                  : "font-semibold text-bg/90"
            }`}
          >
            Contact
          </Link>
          <Link
            href="/network#join"
            className={`px-5.5 py-2.75 text-[13.5px] font-bold tracking-wide transition-all duration-300 hover:opacity-80 ${
              solid ? "bg-ink text-bg" : "bg-bg text-ink"
            }`}
          >
            JOIN
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 flex-none cursor-pointer flex-col items-center justify-center gap-[5px] border-none bg-transparent lg:hidden"
        >
          <span
            className={`block h-[1.5px] w-5 transition-all duration-200 ${
              solid ? "bg-ink" : "bg-bg"
            } ${open ? "translate-y-[3.25px] rotate-45" : ""}`}
          />
          <span
            className={`block h-[1.5px] w-5 transition-all duration-200 ${
              solid ? "bg-ink" : "bg-bg"
            } ${open ? "-translate-y-[3.25px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav className="border-t border-border bg-bg px-6 py-6 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`border-b border-border py-3.5 text-[15px] ${
                  pathname === link.href
                    ? "font-bold text-ink"
                    : "font-semibold text-ink-secondary"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className={`border-b border-border py-3.5 text-[15px] ${
                pathname === "/contact"
                  ? "font-bold text-ink"
                  : "font-semibold text-ink-secondary"
              }`}
            >
              Contact
            </Link>
          </div>
          <Link
            href="/network#join"
            className="mt-5 block bg-ink px-5.5 py-3 text-center text-[13.5px] font-bold tracking-wide text-bg transition-opacity hover:opacity-80"
          >
            JOIN
          </Link>
        </nav>
      )}
    </header>
  );
}
