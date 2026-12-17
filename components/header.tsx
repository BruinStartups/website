"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { basePath } from "@/lib/base-path";

const navLinks = [
	{ href: "/team", label: "Team" },
	{ href: "/sponsors", label: "Sponsors" },
];

const heroPaths = new Set(["/", "/team", "/join", "/sponsors"]);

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
					? "border-b border-line bg-paper/95 backdrop-blur-sm"
					: "border-b border-transparent bg-transparent"
			}`}
		>
			<div
				className={`mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-6 transition-all duration-300 sm:px-10 ${
					solid ? "py-3.5" : "py-9 sm:py-11"
				}`}
			>
				<Link href="/" className="flex items-center">
					<Image
						src={`${basePath}/textmark-split.svg`}
						alt="Bruin Startups"
						width={200}
						height={28}
						className={`h-8 w-auto transition-all duration-300 ${
							solid ? "" : "brightness-0 invert"
						}`}
					/>
				</Link>

				<div className="hidden items-center gap-10 lg:flex">
					<nav className="flex items-center gap-8">
						{navLinks.map((link) => (
							<Link
								key={link.href}
								href={link.href}
								className={`text-[14.5px] transition-colors duration-300 ${
									pathname === link.href
										? solid
											? "font-semibold text-ink"
											: "font-semibold text-paper"
										: solid
											? "text-ink-soft hover:text-ink"
											: "text-paper/85 hover:text-paper"
								}`}
							>
								{link.label}
							</Link>
						))}
					</nav>

					<Link
						href="/join"
						className={`cursor-pointer px-5 py-2.5 text-[14px] font-semibold transition-all duration-300 hover:opacity-85 ${
							solid ? "bg-accent text-paper" : "bg-paper text-ink"
						}`}
					>
						Apply to Join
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
							solid ? "bg-ink" : "bg-paper"
						} ${open ? "translate-y-[3.25px] rotate-45" : ""}`}
					/>
					<span
						className={`block h-[1.5px] w-5 transition-all duration-200 ${
							solid ? "bg-ink" : "bg-paper"
						} ${open ? "-translate-y-[3.25px] -rotate-45" : ""}`}
					/>
				</button>
			</div>

			{open && (
				<nav className="border-t border-line bg-paper px-6 py-6 lg:hidden">
					<div className="flex flex-col gap-1">
						{navLinks.map((link) => (
							<Link
								key={link.href}
								href={link.href}
								className={`border-b border-line py-3.5 text-[15px] ${
									pathname === link.href
										? "font-semibold text-ink"
										: "text-ink-soft"
								}`}
							>
								{link.label}
							</Link>
						))}
					</div>
					<Link
						href="/join"
						className="mt-5 block cursor-pointer bg-accent px-5 py-3 text-center text-[14px] font-semibold text-paper transition-opacity hover:opacity-85"
					>
						Apply to Join
					</Link>
				</nav>
			)}
		</header>
	);
}
