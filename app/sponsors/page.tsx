import Link from "next/link";
import { Hero } from "@/components/hero";
import { CtaSection, LightButton } from "@/components/cta-section";
import { basePath } from "@/lib/base-path";

const whyPartner = [
	{
		title: "Talent Pipeline",
		body: "Connect with UCLA's most driven students across engineering, business, and design ahead of recruiting season.",
	},
	{
		title: "Brand Visibility",
		body: "Your name in front of an audience of founders and builders at every workshop, showcase, and speaker event.",
	},
	{
		title: "Community Goodwill",
		body: "Support hands-on entrepreneurship education and give back to the next generation of company builders.",
	},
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

const tiers = [
	{
		name: "Community",
		featured: false,
		desc: "For companies looking to support the club and meet our members.",
		perks: ["Logo on website", "Newsletter mention", "Event invitations"],
	},
	{
		name: "Partner",
		featured: true,
		desc: "Our most popular tier, active involvement across the year's programming.",
		perks: [
			"Logo on website & decks",
			"Host a workshop or talk",
			"Recruiting session",
			"Social media features",
		],
	},
	{
		name: "Founding Partner",
		featured: false,
		desc: "Deep, year-round collaboration for companies invested in student entrepreneurship.",
		perks: [
			"All Partner benefits",
			"Named event sponsorship",
			"Dedicated mentorship track",
			"First look at member startups",
		],
	},
];

const testimonials = [
	{
		quote:
			"Bruin Startups brought sharp, motivated students to every session we ran, one of the best recruiting touchpoints we have at UCLA.",
		name: "Partner Contact",
		role: "People Team Lead",
	},
	{
		quote:
			"The showcase night gave us a real look at the caliber of founders coming out of this program.",
		name: "Partner Contact",
		role: "Venture Associate",
	},
	{
		quote:
			"Easy to work with, well-organized, and genuinely invested in giving students a great experience.",
		name: "Partner Contact",
		role: "Community Lead",
	},
];

const impact = [
	{
		n: "01",
		body: "Fund workshops and skill-building sessions that give members real, practical founder skills.",
	},
	{
		n: "02",
		body: "Bring mentors, operators, and speakers directly into the room with student founders.",
	},
	{
		n: "03",
		body: "Support startup showcases where member ventures pitch to investors and partners.",
	},
	{
		n: "04",
		body: "Provide founder resources, funding guides, templates, tools, that lower the barrier to starting.",
	},
];

export default function Sponsors() {
	return (
		<>
			<Hero
				image={{
					src: `${basePath}/ucla-anderson.jpg`,
					alt: "UCLA Anderson School of Management",
				}}
				heading="Invest in the next generation of UCLA founders."
				headingClassName="text-[38px] leading-[1.15] sm:text-[50px] sm:leading-[1.12] lg:text-[60px] lg:leading-[1.06]"
			/>

			<section className="mx-auto max-w-[1280px] px-6 pt-16 sm:px-10 sm:pt-20">
				<p className="mb-8 max-w-[720px] text-[17px] leading-relaxed text-ink-secondary">
					Bruin Startups partners with companies, VC firms, and alumni to
					bring resources, mentorship, and opportunity to UCLA&apos;s most
					ambitious student builders. Partnering gets your brand in front of
					a highly-engaged, entrepreneurial student audience.
				</p>
				<Link
					href="/contact"
					className="inline-block bg-ink px-6.5 py-3.5 text-[14.5px] font-bold text-bg transition-opacity hover:opacity-80"
				>
					Start a Conversation
				</Link>
			</section>

			<section className="mt-16 border-b border-border sm:mt-20">
				<div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-6 pb-10 sm:grid-cols-3 sm:gap-6 sm:px-10 sm:pb-13">
					{whyPartner.map((o) => (
						<div key={o.title} className="border-border pr-6 sm:border-r sm:last:border-r-0">
							<h3 className="mb-2 text-[16.5px] font-serif font-normal tracking-tight text-ink">
								{o.title}
							</h3>
							<p className="text-sm leading-relaxed text-ink-muted">
								{o.body}
							</p>
						</div>
					))}
				</div>
			</section>

			<section className="bg-surface py-16 sm:py-20">
				<div className="mx-auto max-w-[1280px] px-6 sm:px-10">
					<div className="mb-9 text-center text-[13px] font-semibold text-ink-muted">
						Our current partners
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
				<h2 className="mb-11 border-b border-border pb-5 text-[28px] font-serif font-normal tracking-tight text-ink">
					Flexible ways to get involved.
				</h2>
				<div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
					{tiers.map((t) => (
						<div
							key={t.name}
							className={`flex flex-col p-7 sm:p-8 ${
								t.featured
									? "border-2 border-ink bg-surface"
									: "border border-border bg-bg"
							}`}
						>
							<div className="mb-2.5 font-serif text-[20px] font-normal tracking-tight text-ink">
								{t.name}
							</div>
							<p className="mb-7 text-sm leading-relaxed text-ink-muted">
								{t.desc}
							</p>
							<div className="flex flex-1 flex-col gap-2.5 border-t border-border pt-6">
								{t.perks.map((perk) => (
									<div
										key={perk}
										className="flex items-baseline gap-2 text-[13.5px] text-ink-secondary"
									>
										<span className="text-ink-faint">-</span>
										{perk}
									</div>
								))}
							</div>
							<Link
								href="/contact"
								className={`mt-7 inline-block px-5 py-3 text-center text-[13px] font-bold tracking-wide transition-opacity hover:opacity-80 ${
									t.featured
										? "bg-ink text-bg"
										: "border border-ink text-ink"
								}`}
							>
								Get in Touch
							</Link>
						</div>
					))}
				</div>
				<p className="mt-8 text-sm text-ink-faint">
					Custom partnerships (recruiting pipelines, hackathon sponsorships,
					in-kind support) are always welcome. Let&apos;s talk about what
					fits.
				</p>
			</section>

			<section className="bg-surface py-16 sm:py-25">
				<div className="mx-auto max-w-[1280px] px-6 sm:px-10">
					<h2 className="mb-11 text-[28px] font-serif font-normal tracking-tight text-ink">
						Feedback from our partners.
					</h2>
					<div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
						{testimonials.map((q) => (
							<div key={q.name + q.role} className="border-t border-border-strong pt-6">
								<p className="mb-5 text-[15px] leading-relaxed text-ink-secondary">
									&ldquo;{q.quote}&rdquo;
								</p>
								<div className="text-[13px] font-bold text-ink">
									{q.name}
								</div>
								<div className="text-[12.5px] text-ink-faint">{q.role}</div>
							</div>
						))}
					</div>
				</div>
			</section>

			<section className="mx-auto max-w-[1280px] px-6 py-16 sm:px-10 sm:py-25">
				<h2 className="mb-11 border-b border-border pb-5 text-[28px] font-serif font-normal tracking-tight text-ink">
					What your partnership makes possible.
				</h2>
				<div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
					{impact.map((i) => (
						<div
							key={i.n}
							className="flex gap-5 border-t border-border py-6"
						>
							<div className="w-9 flex-none text-lg font-bold text-ink-faint">
								{i.n}
							</div>
							<p className="text-[15px] leading-relaxed text-ink-secondary">
								{i.body}
							</p>
						</div>
					))}
				</div>
			</section>

			<CtaSection
				heading="Let's build the next generation of founders together."
				description="Reach out and we'll follow up with a partnership deck and a good time to talk."
				actions={
					<LightButton href="/contact">
						Contact Our Partnerships Team
					</LightButton>
				}
			/>
		</>
	);
}
