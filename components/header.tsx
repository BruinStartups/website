"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/button";
import { DotArt } from "@/components/dot-art";
import { TransitionDots } from "@/components/transition-dots";
import { basePath } from "@/lib/base-path";

const icons = {
	home: (
		<>
			<path d="M3 10.5 12 3l9 7.5" />
			<path d="M5 9.5V20h14V9.5" />
			<path d="M10 20v-6h4v6" />
		</>
	),
	program: (
		<>
			<path d="M12 3 2 8l10 5 10-5-10-5Z" />
			<path d="m2 13 10 5 10-5" />
		</>
	),
	portfolio: (
		<>
			<rect x="3" y="7" width="18" height="13" rx="2" />
			<path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
			<path d="M3 13h18" />
		</>
	),
	team: (
		<>
			<circle cx="9" cy="8" r="3.5" />
			<path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
			<path d="M16 4.6a3.5 3.5 0 0 1 0 6.8" />
			<path d="M18.5 14.2A6.5 6.5 0 0 1 21.5 20" />
		</>
	),
	sponsors: (
		<path d="M12 20.5s-8-4.7-8-10.6A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.9c0 5.9-8 10.6-8 10.6Z" />
	),
};

const navLinks = [
	{ href: "/", label: "Home", icon: icons.home, title: "Home", blurb: "Four cohorts a year for UCLA founders who build.", art: "sun" as const },
	{ href: "/program", label: "Program", icon: icons.program, title: "The program", blurb: "Mentors, workshops, and a small SAFE, ending in demo day.", art: "stairs" as const },
	{ href: "/portfolio", label: "Portfolio", icon: icons.portfolio, title: "Our startups", blurb: "The companies that have come through the program.", art: "ring" as const },
	{ href: "/team", label: "Team", icon: icons.team, title: "Who runs it", blurb: "Eight students run it. There is no faculty.", art: "wave" as const },
	{ href: "/sponsors", label: "Sponsors", icon: icons.sponsors, title: "Back the next cohort", blurb: "Support the UCLA founders building what comes next.", art: "beam" as const },
];

const applyPreview = {
	href: "/apply",
	title: "Apply now",
	blurb: "No pitch deck needed. You hear back within two weeks.",
	art: "diamond" as const,
};

const previews = [...navLinks, applyPreview];

function NavIcon({ children }: { children: React.ReactNode }) {
	return (
		<svg
			viewBox="0 0 24 24"
			className="h-4 w-4 flex-none"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			{children}
		</svg>
	);
}

type Phase = "idle" | "start" | "fill" | "wait" | "reveal";

const BAR_HEIGHT = 67;

export function Header() {
	const pathname = usePathname();
	const router = useRouter();
	const [phase, setPhase] = useState<Phase>("idle");
	const [startScale, setStartScale] = useState(0.1);
	const phaseRef = useRef<Phase>("idle");
	const timers = useRef<number[]>([]);
	const [expanded, setExpanded] = useState(false);
	const [hovered, setHovered] = useState<string | null>(null);
	const ref = useRef<HTMLElement>(null);
	const [prevPathname, setPrevPathname] = useState(pathname);

	if (pathname !== prevPathname) {
		setPrevPathname(pathname);
	}

	useEffect(() => {
		const mobile = window.matchMedia("(max-width: 1023px)").matches;
		document.body.style.overflow = expanded && mobile ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [expanded]);

	useEffect(() => {
		if (!expanded) return;
		const onDown = (e: PointerEvent) => {
			if (ref.current && !ref.current.contains(e.target as Node)) {
				setExpanded(false);
			}
		};
		document.addEventListener("pointerdown", onDown);
		return () => document.removeEventListener("pointerdown", onDown);
	}, [expanded]);

	const expand = () => setExpanded(true);
	const collapse = () => {
		setExpanded(false);
		setHovered(null);
	};

	const setPhaseBoth = (next: Phase) => {
		phaseRef.current = next;
		setPhase(next);
	};

	const later = (fn: () => void, ms: number) => {
		timers.current.push(window.setTimeout(fn, ms));
	};

	useEffect(() => {
		["/", "/program", "/portfolio", "/team", "/sponsors", "/apply"].forEach(
			(href) => router.prefetch(href),
		);
	}, [router]);

	useEffect(() => {
		const pending = timers.current;
		return () => pending.forEach((id) => window.clearTimeout(id));
	}, []);

	const gates = useRef({ navigated: false, closed: false });

	const tryReveal = () => {
		const g = gates.current;
		if (phaseRef.current !== "wait" || !g.navigated || !g.closed) return;
		setPhaseBoth("reveal");
		later(() => setPhaseBoth("idle"), 700);
	};

	useEffect(() => {
		if (phaseRef.current === "idle") return;
		gates.current.navigated = true;
		tryReveal();
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [pathname]);

	const onNavigate = (e: MouseEvent | React.MouseEvent) => {
		if (
			e.defaultPrevented ||
			e.button !== 0 ||
			e.metaKey ||
			e.ctrlKey ||
			e.shiftKey ||
			e.altKey
		) {
			return;
		}
		const anchor = (e.target as HTMLElement).closest("a");
		const raw = anchor?.getAttribute("href");
		if (
			!anchor ||
			!raw ||
			anchor.target === "_blank" ||
			anchor.hasAttribute("download")
		) {
			return;
		}
		if (!raw.startsWith("/") || raw.startsWith("//")) return;
		const to =
			basePath && raw.startsWith(basePath) ? raw.slice(basePath.length) || "/" : raw;
		if (to.split(/[?#]/)[0] === pathname) return;
		if (
			phaseRef.current !== "idle" ||
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		) {
			return;
		}
		e.preventDefault();
		setStartScale(BAR_HEIGHT / window.innerHeight);
		setPhaseBoth("start");
		requestAnimationFrame(() =>
			requestAnimationFrame(() => setPhaseBoth("fill")),
		);
		gates.current = { navigated: false, closed: false };
		router.prefetch(to);
		later(() => router.push(to), 300);
		later(() => {
			setPhaseBoth("wait");
			collapse();
			later(() => {
				gates.current.closed = true;
				tryReveal();
			}, 550);
			later(() => {
				if (phaseRef.current === "wait") {
					gates.current = { navigated: true, closed: true };
					tryReveal();
				}
			}, 12000);
		}, 600);
	};

	useEffect(() => {
		document.addEventListener("click", onNavigate, true);
		return () => document.removeEventListener("click", onNavigate, true);
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [pathname]);


	const overlayStyle: React.CSSProperties = {
		transformOrigin: "top",
		transform: `scaleY(${phase === "start" || phase === "idle" ? startScale : 1})`,
		opacity: phase === "idle" || phase === "reveal" ? 0 : 1,
		transition:
			phase === "fill"
				? "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)"
				: phase === "reveal"
					? "opacity 650ms cubic-bezier(0.4, 0, 0.2, 1)"
					: "none",
	};

	const applyButton = (
		<Button
			href="/apply"
			variant="invert"
			size="sm"
			className="py-2! lg:py-2!"
		>
			Apply now
		</Button>
	);

	const ease = "ease-[cubic-bezier(0.32,0.72,0,1)]";

	const tab = (
		<button
			type="button"
			aria-label={expanded ? "Navigation open" : "Open navigation"}
			onClick={() => (expanded ? collapse() : expand())}
			onFocus={(e) => {
				if (e.currentTarget.matches(":focus-visible")) expand();
			}}
			className="absolute top-full left-1/2 flex h-5 w-14 before:absolute before:-inset-x-10 before:-inset-y-1 before:-bottom-5 before:content-[''] lg:before:-inset-x-3 lg:before:-inset-y-2 -translate-x-1/2 cursor-pointer items-start justify-center rounded-b-xl border-none bg-blue-deep pt-[3px]"
		>
			<span
				className={`flex flex-col items-center transition-transform duration-500 ${ease} ${
					expanded ? "rotate-180" : ""
				}`}
			>
				{[0, 1].map((i) => (
					<svg
						key={i}
						viewBox="0 0 10 6"
						className="chevron-fall -mt-px h-[5px] w-[9px] text-paper"
						style={{
							animation: "chevron-fall 1.6s ease-in-out infinite",
							animationDelay: `${i * 0.25}s`,
						}}
						fill="none"
						stroke="currentColor"
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden
					>
						<path d="M1 1l4 4 4-4" />
					</svg>
				))}
			</span>
		</button>
	);

	return (
		<header
			ref={ref}
			className="fixed inset-x-0 top-[env(safe-area-inset-top)] z-50 h-0"
			onPointerEnter={(e) => {
				if (e.pointerType === "mouse") expand();
			}}
			onPointerLeave={(e) => {
				if (e.pointerType === "mouse") collapse();
			}}
		>
			<div
				aria-hidden
				className={`absolute inset-x-0 top-0 h-[calc(100lvh+env(safe-area-inset-top)+env(safe-area-inset-bottom))] bg-blue-deep ${
					phase !== "start" && phase !== "fill"
						? "pointer-events-none"
						: "pointer-events-auto"
				}`}
				style={overlayStyle}
			/>
			<TransitionDots phase={phase} />
			<div className={`absolute inset-x-0 top-0 bg-blue-deep transition-shadow duration-500 lg:hidden ${expanded ? "shadow-[0_14px_32px_-10px_rgba(10,12,20,0.55)]" : ""}`}>
				<div
					className={`grid transition-[grid-template-rows] duration-500 ${ease} ${
						expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
					}`}
				>
					<div
						inert={!expanded}
						className={`overflow-hidden transition-opacity duration-300 ${
							expanded ? "opacity-100" : "opacity-0"
						}`}
					>
						<div className="flex h-[calc(100dvh-110px)] flex-col px-8 pt-24 pb-10 sm:px-20">
							<nav className="flex flex-1 flex-col justify-center gap-1">
								{navLinks.map((link) => (
									<Link
										key={link.href}
										href={link.href}
										className={`block cursor-pointer py-1.5 font-serif text-[52px] leading-[1.05] tracking-tight sm:text-[72px] ${
											pathname === link.href
												? "text-paper"
												: "text-paper/55"
										}`}
									>
										{link.label}
									</Link>
								))}
								<Link
									href="/apply"
									className="mt-8 flex w-full cursor-pointer items-center justify-center rounded-full bg-paper py-5 font-serif text-[26px] text-blue-deep italic sm:w-auto sm:self-start sm:px-14"
								>
									Apply now
								</Link>
							</nav>
						</div>
					</div>
				</div>
				<div className="h-1" />
				{tab}
			</div>

			<div className={`absolute inset-x-0 top-0 hidden lg:block`}>
				<div
					className={`transition-transform duration-500 will-change-transform ${ease} ${
						expanded ? "translate-y-0" : "-translate-y-[63px]"
					}`}
				>
					<div
						className={`absolute inset-x-0 top-[67px] h-[210px] bg-blue-deep transition-transform duration-500 will-change-transform ${ease} ${
							hovered ? "translate-y-0 shadow-[0_14px_32px_-10px_rgba(10,12,20,0.55)]" : "-translate-y-[210px]"
						}`}
					>
						<div className="relative mx-auto h-full max-w-[1280px]">
							{previews.map((link) => {
								const active = hovered === link.href;
								return (
									<Link
										key={link.href}
										href={link.href}
										tabIndex={active ? 0 : -1}
										className={`absolute inset-0 flex cursor-pointer items-center justify-between gap-16 px-32 pt-2 pb-8 transition-opacity ease-out ${
											active
												? "opacity-100 duration-500"
												: "pointer-events-none opacity-0 duration-300"
										}`}
									>
										<div className="min-w-0">
											<p className="font-serif text-[44px] leading-[1.05] text-paper">
												{link.title}
											</p>
											<p className="mt-4 whitespace-nowrap text-[18px] leading-snug text-paper/75">
												{link.blurb}
											</p>
										</div>
										<DotArt
											variant={link.art}
											light
											className="h-auto max-h-[150px] w-[260px] flex-none"
										/>
									</Link>
								);
							})}
						</div>
						{tab}
					</div>

					<div
						inert={!expanded}
						className={`relative z-10 bg-blue-deep transition-shadow duration-500 ${expanded && !hovered ? "shadow-[0_14px_32px_-10px_rgba(10,12,20,0.55)]" : ""}`}
					>
						<div className="mx-auto flex h-[67px] max-w-[1280px] items-center justify-between px-32">
							<nav className="flex items-center gap-11">
								{navLinks.map((link) => (
									<Link
										key={link.href}
										href={link.href}
										onMouseEnter={() => setHovered(link.href)}
										onFocus={() => setHovered(link.href)}
										className={`flex items-center gap-2 py-1 text-[12.5px] font-bold tracking-wide uppercase transition-colors ${
											pathname === link.href
												? "text-paper"
												: "text-paper/70 hover:text-paper"
										}`}
									>
										<NavIcon>{link.icon}</NavIcon>
										{link.label}
									</Link>
								))}
							</nav>
							<div
								onMouseEnter={() => setHovered(applyPreview.href)}
								onFocus={() => setHovered(applyPreview.href)}
							>
								{applyButton}
							</div>
						</div>
					</div>
				</div>
			</div>
		</header>
	);
}
