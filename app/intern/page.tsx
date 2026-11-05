import { Hero } from "@/components/hero";
import { PlaceholderImage } from "@/components/placeholder-image";
import { Reveal } from "@/components/reveal";
import { CtaSection, LightButton, OutlineButton } from "@/components/cta-section";
import { basePath } from "@/lib/base-path";

const responsibilities = [
	{
		title: "Plan events",
		body: "Mixers, fireside chats, and showcases that bring the network together.",
	},
	{
		title: "Run founder matching",
		body: "Pair students, skills, and ideas so new teams can start building.",
	},
	{
		title: "Shape programs",
		body: "Help design the workshops, mentorship, and resources the network runs on.",
	},
];

const timeline = [
	{
		date: "Sep 24",
		title: "Info Session",
		body: "Meet the exec board and current interns, and see what the quarter looks like.",
	},
	{
		date: "Sep 24 – Oct 3",
		title: "Application",
		body: "Apply below. About ten minutes, no resume needed.",
	},
	{
		date: "Oct 6 · Invite only",
		title: "Professional Night",
		body: "Selected applicants meet the team in a casual setting.",
	},
	{
		date: "Oct 8 – 10 · Invite only",
		title: "Coffee Chats",
		body: "One-on-one conversations with current interns.",
	},
	{
		date: "Oct 13 – 15",
		title: "Interview Round",
		body: "A short conversation with two interns about fit and motivation.",
	},
	{
		date: "Oct 17",
		title: "Final Decisions",
		body: "Offers go out by email.",
	},
];

export default function Intern() {
	return (
		<>
			<Hero
				image={{
					src: `${basePath}/ucla-field.jpg`,
					alt: "UCLA campus field",
				}}
				heading="Run Bruin Startups for a quarter."
				headingClassName="text-[38px] leading-[1.15] sm:text-[50px] sm:leading-[1.12] lg:text-[58px] lg:leading-[1.08]"
			/>

			<section className="mx-auto max-w-[1280px] px-6 pt-16 pb-16 sm:px-10 sm:pt-22 sm:pb-20">
				<Reveal>
					<p className="max-w-[700px] text-[17px] leading-relaxed text-ink-secondary">
						A selective quarter each fall. The network itself stays
						open to everyone, year-round.
					</p>
				</Reveal>
				<div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-border pt-12 sm:grid-cols-3">
					{responsibilities.map((r, i) => (
						<Reveal key={r.title} delay={i * 80}>
							<h3 className="mb-2 text-lg font-serif font-normal tracking-tight text-ink">
								{r.title}
							</h3>
							<p className="text-[14.5px] leading-relaxed text-ink-secondary">
								{r.body}
							</p>
						</Reveal>
					))}
				</div>
			</section>

			<section className="bg-surface px-6 py-16 sm:px-10 sm:py-20">
				<div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
					<Reveal>
						<PlaceholderImage
							label="photo: past intern class"
							className="aspect-[4/5] lg:sticky lg:top-28 lg:h-[calc(100%-7rem)]"
						/>
					</Reveal>
					<div>
						<Reveal className="mb-9">
							<h2 className="text-[28px] font-serif font-normal tracking-tight text-ink">
								How it works.
							</h2>
						</Reveal>
						<div className="flex flex-col">
							{timeline.map((s, i) => (
								<div key={s.title} className="flex gap-4">
									<div className="relative flex w-4 flex-none justify-center">
										{i < timeline.length - 1 && (
											<div className="absolute top-1 bottom-0 w-px bg-border-strong" />
										)}
										<div className="relative z-10 mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent" />
									</div>
									<div className="flex-1 pb-7">
										<div className="mb-1 text-[11px] font-semibold tracking-wide text-ink-faint uppercase">
											{s.date}
										</div>
										<h3 className="mb-1 text-[16px] font-serif font-normal tracking-tight text-ink">
											{s.title}
										</h3>
										<p className="text-[13.5px] leading-relaxed text-ink-muted">
											{s.body}
										</p>
									</div>
								</div>
							))}
						</div>
						<p className="mt-2 text-sm text-ink-faint">
							Dates are for Fall 2026 and subject to change.
						</p>
					</div>
				</div>
			</section>

			<CtaSection
				heading="Ready to apply?"
				description="Applications open September 24 and close October 3. The network itself stays open to everyone, no application needed."
				actions={
					<>
						<LightButton href="/contact">Apply to the Intern Class</LightButton>
						<OutlineButton href="/network">Explore the Network</OutlineButton>
					</>
				}
			/>
		</>
	);
}
