import Link from "next/link";
import { Hero } from "@/components/hero";
import { PlaceholderImage } from "@/components/placeholder-image";
import { CtaSection, LightButton, OutlineButton } from "@/components/cta-section";
import { basePath } from "@/lib/base-path";

const facts = [
	{ stat: "All Majors", label: "Open to every field of study" },
	{ stat: "6 Programs", label: "Workshops to founder resources" },
	{ stat: "Every Quarter", label: "New cohorts, events, and projects" },
	{ stat: "Student-Run", label: "Built and led entirely by Bruins" },
];

const sponsorLogos = [
	"PARTNER CO.",
	"VENTURE GRP",
	"STUDIO X",
	"CAPITAL & CO",
	"BUILD LABS",
	"NORTH PEAK",
	"ATLAS FUND",
	"FORGE VC",
	"SIGNAL CO",
	"LUMEN GRP",
	"APEX LABS",
	"RANGE CAP",
];

const events = [
	{
		date: "Sep 24",
		title: "Fall Kickoff Mixer",
		body: "Meet the Bruin Startups community and explore this quarter's programming.",
	},
	{
		date: "Oct 15",
		title: "Founder Fireside Chat",
		body: "A conversation with a UCLA alum founder on building and scaling a company.",
	},
	{
		date: "Nov 12",
		title: "Pitch Night Showcase",
		body: "Member teams present their startups to a panel of mentors and guests.",
	},
];

const startups = [
	{
		name: "Startup One",
		body: "A member-built venture tackling a real problem, born out of a Bruin Startups project.",
	},
	{
		name: "Startup Two",
		body: "Founded by members who met through the club's collaborative project track.",
	},
	{
		name: "Startup Three",
		body: "Launched after incubating through Bruin Startups mentorship and showcase events.",
	},
];

export default function Home() {
	return (
		<>
			<Hero
				image={{
					src: `${basePath}/ucla-bkgd.jpg`,
					alt: "UCLA campus",
				}}
				heading="UCLA's community of student founders and builders."
			/>

			<section className="border-b border-border">
				<div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-x-6 gap-y-8 px-6 py-10 sm:grid-cols-4 sm:px-10 sm:py-12">
					{facts.map((f) => (
						<div key={f.stat} className="border-border pr-6 sm:border-r sm:last:border-r-0">
							<div className="mb-1.5 text-[22px] font-bold tracking-[-0.005em] text-ink sm:text-[26px]">
								{f.stat}
							</div>
							<div className="text-[13px] text-ink-faint">{f.label}</div>
						</div>
					))}
				</div>
			</section>

			<section className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-6 py-16 sm:px-10 sm:py-25 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
				<PlaceholderImage
					label="photo: club general meeting"
					className="aspect-square"
				/>
				<div>
					<h2 className="mb-5 text-pretty text-[26px] font-serif font-normal tracking-tight text-ink sm:text-[30px]">
						A community of founders, builders, and innovators.
					</h2>
					<p className="text-base leading-relaxed text-ink-secondary">
						Bruin Startups exists to build a community of student founders,
						builders, designers, engineers, and innovators at UCLA. We&apos;re
						open to students of every major and every experience level,
						whether you&apos;re on your third startup or exploring
						entrepreneurship for the first time.
					</p>
				</div>
			</section>

			<section className="bg-surface">
				<div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-6 py-16 sm:px-10 sm:py-25 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
					<div className="order-2 lg:order-1">
						<h2 className="mb-5 text-pretty text-[26px] font-serif font-normal tracking-tight text-ink sm:text-[30px]">
							Six programs, one path from idea to launch.
						</h2>
						<p className="mb-6.5 text-base leading-relaxed text-ink-secondary">
							Workshops, showcases, mentorship, speaker events, collaborative
							projects, and founder resources, all built to move members
							from curiosity to company.
						</p>
						<Link
							href="/programs"
							className="border-b border-ink pb-0.5 text-[14.5px] font-bold text-ink"
						>
							Explore all programs →
						</Link>
					</div>
					<PlaceholderImage
						label="photo: workshop in progress"
						className="order-1 aspect-square lg:order-2"
					/>
				</div>
			</section>

			<section className="mx-auto max-w-[1280px] px-6 py-16 sm:px-10 sm:py-25">
				<div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-5">
					<h2 className="text-2xl font-serif font-normal tracking-tight text-ink">
						Upcoming events
					</h2>
					<Link href="/events" className="text-sm font-bold text-ink-muted">
						Full calendar →
					</Link>
				</div>
				<div className="flex flex-col">
					{events.map((e) => (
						<div
							key={e.title}
							className="grid grid-cols-[80px_1fr] items-start gap-4 border-b border-border py-6 sm:grid-cols-[110px_1fr] sm:items-center sm:gap-6"
						>
							<div className="text-[13px] font-bold tracking-wider text-ink-faint uppercase">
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
						</div>
					))}
				</div>
			</section>

			<section className="bg-surface py-16 sm:py-20">
				<div className="mx-auto max-w-[1280px] px-6 sm:px-10">
					<div className="mb-9 text-center text-[13px] font-semibold text-ink-muted">
						Backed by partners who invest in student founders
					</div>
					<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
						{sponsorLogos.map((name) => (
							<div
								key={name}
								className="flex aspect-[2.4/1] items-center justify-center border border-border bg-bg transition-colors hover:border-border-strong"
							>
								<span className="font-mono text-[11.5px] font-semibold tracking-wide text-ink-muted">
									{name}
								</span>
							</div>
						))}
					</div>
				</div>
			</section>

			<section className="mx-auto max-w-[1280px] px-6 py-16 sm:px-10 sm:py-25">
				<div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-5">
					<h2 className="text-2xl font-serif font-normal tracking-tight text-ink">
						Startups built by Bruins
					</h2>
					<Link href="/portfolio" className="text-sm font-bold text-ink-muted">
						See the portfolio →
					</Link>
				</div>
				<div className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
					{startups.map((v) => (
						<div key={v.name} className="group border-t border-border pt-5">
							<PlaceholderImage
								label="product shot"
								className="mb-4.5 aspect-[16/10] transition-opacity group-hover:opacity-80"
							/>
							<h3 className="mb-1.5 text-base font-serif font-normal tracking-tight text-ink">
								{v.name}
							</h3>
							<p className="text-[13.5px] leading-relaxed text-ink-muted">
								{v.body}
							</p>
						</div>
					))}
				</div>
			</section>

			<CtaSection
				heading="Ready to build, or ready to back the builders?"
				description="Whether you're a UCLA student ready to start something, or a company looking to invest in tomorrow's founders, there's a place for you here."
				actions={
					<>
						<LightButton href="/join">Join the Club</LightButton>
						<OutlineButton href="/sponsors">Become a Partner</OutlineButton>
					</>
				}
			/>
		</>
	);
}
