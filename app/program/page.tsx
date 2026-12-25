import { DotArt } from "@/components/dot-art";
import { DotGrid } from "@/components/dot-grid";
import { TermCard } from "@/components/term-card";
import { PageHeader } from "@/components/page-header";

const icons = {
	edit: (
		<>
			<path d="M4 20h4L19 9l-4-4L4 16v4z" />
			<path d="M13.5 6.5l4 4" />
		</>
	),
	doc: (
		<>
			<path d="M7 3h7l4 4v14H7z" />
			<path d="M14 3v4h4" />
		</>
	),
	clock: (
		<>
			<circle cx="12" cy="12" r="9" />
			<path d="M12 7v5l3 2" />
		</>
	),
	calendar: (
		<>
			<rect x="4" y="5" width="16" height="15" rx="2" />
			<path d="M4 10h16M9 3v4M15 3v4" />
		</>
	),
	chat: <path d="M4 5h16v11H9l-5 4z" />,
	coin: (
		<>
			<circle cx="12" cy="12" r="9" />
			<path d="M12 7v10M9.5 9.5c0-1 1-1.5 2.5-1.5s2.5.5 2.5 1.5-1 1.3-2.5 1.5-2.5.5-2.5 1.5 1 1.5 2.5 1.5 2.5-.5 2.5-1.5" />
		</>
	),
	stage: (
		<>
			<path d="M4 4h16v11H4z" />
			<path d="M12 15v5M8 20h8" />
		</>
	),
	users: (
		<>
			<circle cx="9" cy="8" r="3" />
			<path d="M3 20c0-3 3-5 6-5s6 2 6 5" />
			<path d="M16 5a3 3 0 010 6M18 15c2 .5 3 2.5 3 5" />
		</>
	),
	flag: <path d="M5 21V4M5 4h12l-2 4 2 4H5" />,
};

const steps = [
	{
		title: "Apply",
		points: [
			{ icon: "edit", text: "Tell us what you're building" },
			{ icon: "doc", text: "No pitch deck needed" },
			{ icon: "clock", text: "Hear back in two weeks" },
		],
		art: "sun" as const,
		tone: "bg-stone text-ink",
		dark: false,
	},
	{
		title: "Build for 8 to 10 weeks",
		points: [
			{ icon: "calendar", text: "Weekly mentor check-ins" },
			{ icon: "chat", text: "Hands-on founder workshops" },
			{ icon: "coin", text: "A small SAFE to keep going" },
		],
		art: "stairs" as const,
		tone: "bg-blue-deep text-paper",
		dark: true,
	},
	{
		title: "Demo day",
		points: [
			{ icon: "stage", text: "Pitch to investors" },
			{ icon: "users", text: "Meet alumni and the community" },
			{ icon: "flag", text: "At the end of the quarter" },
		],
		art: "beam" as const,
		tone: "bg-ink text-paper",
		dark: true,
	},
];

const terms = [
	{
		label: "Funding",
		value: "A small SAFE, with terms shared before you accept a spot.",
		detail: "Full terms are shared before you accept.",
		art: "coins" as const,
		tone: "bg-ink text-paper",
		dark: true,
	},
	{
		label: "Equity",
		value: "Minimal, and disclosed up front.",
		detail: "A minimal stake. No surprises later.",
		art: "pie" as const,
		tone: "bg-stone text-ink",
		dark: false,
	},
	{
		label: "Team size",
		value: "One to four founders.",
		detail: "Solo founders welcome. Up to four per team.",
		art: "people" as const,
		tone: "bg-stone text-ink",
		dark: false,
	},
	{
		label: "Stage",
		value: "Idea to early traction.",
		detail: "A finished product is not required.",
		art: "growth" as const,
		tone: "bg-ink text-paper",
		dark: true,
	},
	{
		label: "Eligibility",
		value: "UCLA students and recent grads.",
		detail: "Current students and recent grads.",
		art: "check" as const,
		tone: "bg-ink text-paper sm:bg-blue-deep",
		dark: true,
	},
	{
		label: "Commitment",
		value: "Your main project for the quarter.",
		detail: "Weekly mentor check-ins keep you moving.",
		art: "target" as const,
		tone: "bg-blue-deep text-paper sm:bg-ink",
		dark: true,
	},
];

export default function Program() {
	return (
		<>
			<PageHeader heading="The Accelerator" />

			<section className="grid lg:grid-cols-3">
				{steps.map((step, idx) => (
					<article
						key={step.title}
						className={`relative grid grid-cols-[1fr_42%] gap-x-4 gap-y-6 overflow-hidden px-7 py-10 sm:flex sm:min-h-[520px] sm:flex-col sm:justify-between sm:gap-16 sm:p-14 sm:p-14 lg:min-h-[680px] ${step.tone}`}
					>
						<div
							className="pointer-events-none absolute inset-0"
							style={{
								maskImage: "linear-gradient(to bottom, black 30%, rgba(0,0,0,0.35) 80%)",
								WebkitMaskImage: "linear-gradient(to bottom, black 30%, rgba(0,0,0,0.35) 80%)",
							}}
						>
							<DotGrid dark={step.dark} seed={idx * 4 + 3} />
						</div>
						<div className="relative col-start-2 row-start-1 w-full self-center">
							<DotArt
								variant={step.art}
								light={step.dark}
								scale={1.1}
								className="h-auto"
							/>
						</div>
						<div className="contents sm:relative sm:block">
							<h2 className="col-start-1 row-start-1 self-center text-balance font-serif text-[38px] leading-[1.05] sm:text-[56px] lg:min-h-[2.1em]">
								{step.title}
							</h2>
							<ul className="col-span-2 row-start-2 flex flex-col justify-end gap-3 sm:mt-7 sm:gap-4 lg:min-h-[170px]">
								{step.points.map((pt) => (
									<li
										key={pt.text}
										className="flex items-center gap-3.5 text-[18px] leading-snug font-medium sm:text-[19px]"
									>
										<span
											className={`flex h-9 w-9 flex-none items-center justify-center rounded-full ${
												step.dark ? "bg-paper/15" : "bg-ink/8"
											}`}
										>
											<svg
												viewBox="0 0 24 24"
												className="h-[18px] w-[18px]"
												fill="none"
												stroke="currentColor"
												strokeWidth="1.7"
												strokeLinecap="round"
												strokeLinejoin="round"
												aria-hidden="true"
											>
												{icons[pt.icon as keyof typeof icons]}
											</svg>
										</span>
										{pt.text}
									</li>
								))}
							</ul>
						</div>
					</article>
				))}
			</section>

			<div className="hidden items-center justify-center gap-6 py-20 sm:flex" aria-hidden="true">
				<hr className="m-0 h-px w-10 border-0 bg-line-strong sm:w-16" />
				<span className="h-1.5 w-1.5 rounded-full bg-blue" />
				<hr className="m-0 h-px w-10 border-0 bg-line-strong sm:w-16" />
			</div>

			<section>
				<div className="grid grid-cols-2 lg:grid-cols-4">
					<div className="relative flex items-end overflow-hidden bg-blue-deep px-6 py-12 text-paper col-span-2 sm:p-12">
						<DotGrid dark seed={29} />
						<h2 className="relative text-balance font-serif text-[52px] leading-[0.98] sm:text-[96px]">
							What you get
						</h2>
					</div>
					{terms.map((t) => (
						<TermCard
							key={t.label}
							label={t.label}
							detail={t.detail}
							art={t.art}
							tone={t.tone}
							dark={t.dark}
						/>
					))}
				</div>
			</section>
		</>
	);
}
