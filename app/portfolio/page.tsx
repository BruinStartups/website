import { PlaceholderImage } from "@/components/placeholder-image";
import { CtaSection, LightButton } from "@/components/cta-section";

const startups = [
	{
		category: "Consumer",
		name: "Startup One",
		body: "A member-built venture tackling a real problem, born out of a Bruin Startups project.",
	},
	{
		category: "B2B SaaS",
		name: "Startup Two",
		body: "Founded by members who met through the club's collaborative project track.",
	},
	{
		category: "Fintech",
		name: "Startup Three",
		body: "Launched after incubating through Bruin Startups mentorship and showcase events.",
	},
	{
		category: "Health",
		name: "Startup Four",
		body: "Built by a cross-functional team formed at a Bruin Startups showcase.",
	},
	{
		category: "Marketplace",
		name: "Startup Five",
		body: "Grew out of a mentorship pairing with a Bruin Startups alum founder.",
	},
	{
		category: "AI / ML",
		name: "Startup Six",
		body: "Started as a workshop side-project, now a full-time venture.",
	},
];

export default function Portfolio() {
	return (
		<>
			<section className="mx-auto max-w-[1280px] px-6 pt-16 pb-12 sm:px-10 sm:pt-22 sm:pb-15">
				<div className="max-w-[700px]">
					<h1 className="mb-5 text-pretty text-[32px] leading-[1.2] font-serif font-normal tracking-tight text-ink sm:text-[42px] sm:leading-[1.15]">
						Startups built by Bruins.
					</h1>
					<p className="text-[17px] leading-relaxed text-ink-secondary">
						Ventures founded, incubated, or shaped by members through our
						showcases, mentorship, and project tracks.
					</p>
				</div>
			</section>

			<section className="mx-auto max-w-[1280px] px-6 pb-16 sm:px-10 sm:pb-27.5">
				<div className="grid grid-cols-1 gap-x-8 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
					{startups.map((v) => (
						<div key={v.name} className="group border-t border-border pt-5.5">
							<PlaceholderImage
								label="product shot"
								className="mb-5 aspect-[16/10] transition-opacity group-hover:opacity-80"
							/>
							<div className="mb-2 text-[11.5px] font-semibold text-ink-faint">
								{v.category}
							</div>
							<h3 className="mb-2 text-[16.5px] font-serif font-normal tracking-tight text-ink">
								{v.name}
							</h3>
							<p className="text-sm leading-relaxed text-ink-muted">
								{v.body}
							</p>
						</div>
					))}
				</div>
			</section>

			<CtaSection
				heading="Building something of your own?"
				description="Join Bruin Startups to get the mentorship, resources, and stage to showcase it."
				actions={<LightButton href="/join">Join the Club</LightButton>}
			/>
		</>
	);
}
