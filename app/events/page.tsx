import { PlaceholderImage } from "@/components/placeholder-image";
import { CtaSection, LightButton } from "@/components/cta-section";

const upcoming = [
	{
		date: "Sep 24",
		title: "Fall Kickoff Mixer",
		body: "Meet the Bruin Startups community and explore this quarter's programming.",
		location: "Ackerman Union",
	},
	{
		date: "Oct 08",
		title: "Workshop: Fundraising 101",
		body: "A practical intro to raising a pre-seed round, taught by a founder-in-residence.",
		location: "Anderson School",
	},
	{
		date: "Oct 15",
		title: "Founder Fireside Chat",
		body: "A conversation with a UCLA alum founder on building and scaling a company.",
		location: "Kerckhoff Hall",
	},
	{
		date: "Nov 05",
		title: "Collaborative Project Demo Day",
		body: "Quarter-long project teams show what they built.",
		location: "Engineering VI",
	},
	{
		date: "Nov 12",
		title: "Pitch Night Showcase",
		body: "Member teams present their startups to a panel of mentors and guests.",
		location: "Ackerman Union",
	},
];

const past = [
	{ title: "Spring Showcase", date: "May 2026" },
	{ title: "VC Panel Night", date: "Apr 2026" },
	{ title: "Design Sprint Workshop", date: "Mar 2026" },
	{ title: "Winter Mixer", date: "Feb 2026" },
];

export default function Events() {
	return (
		<>
			<section className="mx-auto max-w-[1280px] px-6 pt-16 pb-12 sm:px-10 sm:pt-22 sm:pb-15">
				<div className="max-w-[700px]">
					<h1 className="mb-5 text-pretty text-[32px] leading-[1.2] font-serif font-normal tracking-tight text-ink sm:text-[42px] sm:leading-[1.15]">
						Where our community comes together.
					</h1>
					<p className="text-[17px] leading-relaxed text-ink-secondary">
						Workshops, showcases, mixers, and speaker events, all quarter
						long, all open to members.
					</p>
				</div>
			</section>

			<section className="mx-auto max-w-[1280px] px-6 pb-16 sm:px-10 sm:pb-25">
				<h2 className="mb-6 text-xl font-serif font-normal tracking-tight text-ink">Upcoming</h2>
				<div className="flex flex-col border-t border-border">
					{upcoming.map((e) => (
						<div
							key={e.title}
							className="grid grid-cols-[70px_1fr] items-start gap-x-4 gap-y-1.5 border-b border-border py-6.5 sm:grid-cols-[120px_1fr_150px] sm:items-center sm:gap-6"
						>
							<div className="text-[13px] font-bold text-ink-faint uppercase">
								{e.date}
							</div>
							<div>
								<h3 className="mb-1.25 text-[17px] font-serif font-normal tracking-tight text-ink">
									{e.title}
								</h3>
								<p className="text-sm leading-relaxed text-ink-muted">
									{e.body}
								</p>
							</div>
							<div className="col-start-2 text-[13px] font-semibold text-ink-faint sm:col-start-3 sm:text-right">
								{e.location}
							</div>
						</div>
					))}
				</div>
			</section>

			<section className="bg-surface py-16 sm:py-22.5">
				<div className="mx-auto max-w-[1280px] px-6 sm:px-10">
					<h2 className="mb-9 text-xl font-serif font-normal tracking-tight text-ink">Past events</h2>
					<div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
						{past.map((p) => (
							<div key={p.title}>
								<PlaceholderImage
									label="event photo"
									className="mb-3.5 aspect-[4/3]"
								/>
								<h4 className="mb-0.5 text-[15px] font-serif font-normal tracking-tight text-ink">
									{p.title}
								</h4>
								<p className="text-[12.5px] text-ink-faint">{p.date}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			<CtaSection
				heading="Don't miss the next one."
				actions={<LightButton href="/join">Join the Club</LightButton>}
			/>
		</>
	);
}
