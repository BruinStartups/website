import { CtaSection, LightButton } from "@/components/cta-section";

const programs = [
	{
		title: "Educational Workshops",
		body: "Skill-building sessions on fundraising, product design, growth, legal basics, and technical topics, taught by members, mentors, and guest practitioners.",
	},
	{
		title: "Startup Showcases",
		body: "Quarterly events where member ventures demo and pitch to a room of peers, mentors, and visiting investors and operators.",
	},
	{
		title: "Mentorship Program",
		body: "Get paired with founders, operators, and UCLA alumni for ongoing guidance as you develop your idea or company.",
	},
	{
		title: "Speaker Series",
		body: "Founders and investors visit to share candid, hard-won lessons from the earliest days of building their companies.",
	},
	{
		title: "Collaborative Projects",
		body: "Cross-functional teams of designers, engineers, and business students form to ship real products over a quarter.",
	},
	{
		title: "Founder Resources",
		body: "A living library of templates, funding guides, and tools to help members move from idea to launch.",
	},
];

export default function Programs() {
	return (
		<>
			<section className="mx-auto max-w-[1280px] px-6 pt-16 pb-12 sm:px-10 sm:pt-22 sm:pb-15">
				<div className="max-w-[700px]">
					<h1 className="mb-5 text-pretty text-[32px] leading-[1.2] font-serif font-normal tracking-tight text-ink sm:text-[42px] sm:leading-[1.15]">
						Every path into entrepreneurship.
					</h1>
					<p className="text-[17px] leading-relaxed text-ink-secondary">
						From your first workshop to pitching in front of investors, our
						programming meets you wherever you are in your founder journey.
					</p>
				</div>
			</section>

			<section className="mx-auto max-w-[1280px] px-6 pb-16 sm:px-10 sm:pb-27.5">
				<div className="flex flex-col border-t border-border">
					{programs.map((p) => (
						<div
							key={p.title}
							className="border-b border-border py-9"
						>
							<h2 className="mb-3 text-xl font-serif font-normal tracking-tight text-ink">
								{p.title}
							</h2>
							<p className="max-w-[640px] text-[15px] leading-relaxed text-ink-secondary">
								{p.body}
							</p>
						</div>
					))}
				</div>
			</section>

			<CtaSection
				heading="Find your program."
				description="Membership gives you access to everything above. No separate applications needed."
				actions={<LightButton href="/join">Join the Club</LightButton>}
			/>
		</>
	);
}
