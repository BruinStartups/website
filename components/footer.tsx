import Image from "next/image";
import { basePath } from "@/lib/base-path";

const socials = [
	{
		label: "LinkedIn",
		href: "https://linkedin.com/company/bruin-startups",
		icon: (
			<svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
				<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
			</svg>
		),
	},
	{
		label: "Instagram",
		href: "https://instagram.com/bruin_startups",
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
		<footer className="border-t border-line bg-paper">
			<div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-6 py-8 text-[13px] text-ink-faint sm:flex-row sm:items-center sm:justify-between sm:px-10">
				<div className="flex items-center gap-5">
					<Image
						src={`${basePath}/icon.png`}
						alt="Bruin Startups"
						width={430}
						height={485}
						className="h-7 w-auto"
					/>
					<span>© 2026 Bruin Startups</span>
				</div>
				<div className="flex items-center gap-4">
					{socials.map((s) => (
						<a
							key={s.label}
							href={s.href}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={s.label}
							className="flex h-8 w-8 cursor-pointer items-center justify-center text-ink-faint transition-colors hover:text-ink"
						>
							{s.icon}
						</a>
					))}
				</div>
			</div>
		</footer>
	);
}
