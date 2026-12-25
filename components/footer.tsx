"use client";

import { usePathname } from "next/navigation";
import { DotGrid } from "@/components/dot-grid";
import { Button } from "@/components/button";
import { basePath } from "@/lib/base-path";

const reducedPaths = ["/apply", "/sponsors"];

export function Footer() {
	const pathname = usePathname().replace(/\/$/, "");
	const reduced = reducedPaths.includes(pathname);
	return (
		<footer className="relative bg-ink text-paper">
			<DotGrid dark seed={9} />
			{!reduced && (
			<div className="relative mx-auto max-w-[1280px] px-6 pt-16 pb-10 sm:px-10 sm:pt-20 sm:pb-28">
				<div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left sm:items-end sm:justify-between sm:gap-10">
					<h2 className="max-w-[480px] text-balance font-serif text-[26px] leading-[1.2] sm:text-[30px]">
						Apply with your startup.{" "}
						<em className="italic">We read every application ourselves.</em>
					</h2>
					<Button
						href="/apply"
						variant="invert"
						size="sm"
						className="flex-none self-center px-8! py-4! text-[14px]! sm:self-auto sm:px-12! sm:py-6! sm:text-[17px]!"
					>
						Apply now
					</Button>
				</div>
			</div>
			)}

			<div className={`relative px-3 sm:px-5 ${reduced ? "pt-10 sm:pt-16" : "mt-2 sm:mt-16"}`}>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img
					src={`${basePath}/textmark-extended.svg`}
					alt="Bruin Startups"
					className="block w-full brightness-0 invert [mask-image:linear-gradient(to_bottom,black_30%,transparent_100%)]"
				/>
				<div className="relative mx-auto flex max-w-[1280px] items-center justify-center gap-2 px-3 pt-8 pb-10 text-paper/80 sm:gap-4 sm:pt-20 sm:pb-16 sm:px-5">
					<a
						href="https://linkedin.com/company/bruin-startups"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="Bruin Startups on LinkedIn"
						className="flex h-11 w-11 items-center justify-center transition-colors hover:text-paper sm:h-9 sm:w-9"
					>
						<svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
							<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
						</svg>
					</a>
					<a
						href="https://instagram.com/bruin_startups"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="Bruin Startups on Instagram"
						className="flex h-11 w-11 items-center justify-center transition-colors hover:text-paper sm:h-9 sm:w-9"
					>
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.8"
							className="h-5 w-5"
						>
							<rect x="2.5" y="2.5" width="19" height="19" rx="5" />
							<circle cx="12" cy="12" r="4.3" />
							<circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
						</svg>
					</a>
					<a
						href="mailto:partnerships@bruinstartups.org"
						aria-label="Email Bruin Startups"
						className="flex h-11 w-11 items-center justify-center transition-colors hover:text-paper sm:h-9 sm:w-9"
					>
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.8"
							strokeLinecap="round"
							strokeLinejoin="round"
							className="h-5 w-5"
						>
							<rect x="2.5" y="4.5" width="19" height="15" rx="3" />
							<path d="M3 7l9 6.5L21 7" />
						</svg>
					</a>
				</div>
			</div>
		</footer>
	);
}
