import Link from "next/link";
import { Hero } from "@/components/hero";
import { PlaceholderImage } from "@/components/placeholder-image";
import { CtaSection, LightButton, OutlineButton } from "@/components/cta-section";
import { Reveal } from "@/components/reveal";
import { basePath } from "@/lib/base-path";

const events = [
	{
		date: "Sep 24",
		title: "Fall Kickoff Mixer",
		body: "Meet the Bruin Startups network and explore this quarter's programming.",
	},
	{
		date: "Oct 15",
		title: "Founder Fireside Chat",
		body: "A conversation with a UCLA alum founder on building and scaling a company.",
	},
	{
		date: "Nov 12",
		title: "Pitch Night Showcase",
		body: "Teams from across the network present their startups to a panel of mentors and guests.",
	},
];

const startups = [
	{
		name: "Startup One",
		body: "A venture tackling a real problem, born out of a Bruin Startups project.",
	},
	{
		name: "Startup Two",
		body: "Founded by two students who met through founder matching.",
	},
	{
		name: "Startup Three",
		body: "Launched after incubating through Bruin Startups mentorship and showcase events.",
	},
];

const offerings = [
	{
		title: "The Directory",
		body: "A searchable directory of UCLA's people, startups, and open opportunities, built to help you find exactly who or what you're looking for.",
		href: "/network",
	},
	{
		title: "The Network",
		body: "Every UCLA student, founder, organization, and startup belongs here, whether you're building today or just getting curious. No application required.",
		href: "/network#join",
	},
	{
		title: "Fall Intern Class",
		body: "A selective, quarter-long program each fall for students who want hands-on experience running the organization.",
		href: "/intern",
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
				heading="The network for every UCLA founder, builder, and startup."
			/>

			<section className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-6 py-16 sm:px-10 sm:py-25 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
				<Reveal>
					<PlaceholderImage
						label="photo: general meeting"
						className="aspect-square"
					/>
				</Reveal>
				<Reveal delay={120}>
					<h2 className="mb-5 text-pretty text-[26px] font-serif font-normal tracking-tight text-ink sm:text-[30px]">
						One network, every Bruin building something.
					</h2>
					<p className="mb-6.5 text-base leading-relaxed text-ink-secondary">
						Bruin Startups exists to connect every UCLA student, founder,
						organization, and startup, whether you already exist or just want
						to. There&apos;s no application to join the network. Founder
						matching, programs, and mentorship give that network one place to
						find each other and build.
					</p>
					<Link
						href="/network"
						className="group inline-flex items-center gap-1 border-b border-ink pb-0.5 text-[14.5px] font-bold text-ink transition-colors hover:border-accent hover:text-accent"
					>
						Explore the network
						<span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
							→
						</span>
					</Link>
				</Reveal>
			</section>

			<section className="bg-surface">
				<div className="mx-auto max-w-[1280px] px-6 py-16 sm:px-10 sm:py-25">
					<Reveal className="mb-10 border-b border-border pb-5">
						<h2 className="text-2xl font-serif font-normal tracking-tight text-ink">
							What the network gives you
						</h2>
					</Reveal>
					<div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-3">
						{offerings.map((o, i) => (
							<Reveal key={o.title} delay={i * 90}>
								<Link href={o.href} className="group block">
									<h3 className="mb-2 text-lg font-serif font-normal tracking-tight text-ink transition-colors group-hover:text-accent">
										{o.title}
									</h3>
									<p className="text-[14.5px] leading-relaxed text-ink-secondary">
										{o.body}
									</p>
								</Link>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			<section className="mx-auto max-w-[1280px] px-6 py-16 sm:px-10 sm:py-25">
				<Reveal className="mb-10 border-b border-border pb-5">
					<h2 className="text-2xl font-serif font-normal tracking-tight text-ink">
						Upcoming events
					</h2>
				</Reveal>
				<div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
					{events.map((e, i) => {
						const [month, day] = e.date.split(" ");
						return (
							<Reveal key={e.title} delay={i * 90}>
								<div className="block h-full bg-bg">
									<PlaceholderImage
										label="event photo"
										className="aspect-[16/10] border-b border-border"
									/>
									<div className="px-6 py-6">
										<div className="mb-4 flex items-baseline justify-between gap-3 border-b border-border pb-4">
											<span className="flex items-baseline gap-1.5 font-serif text-[22px] leading-none tracking-tight text-ink">
												{day}
												<span className="font-sans text-[11px] font-semibold tracking-wider text-ink-faint uppercase">
													{month}
												</span>
											</span>
										</div>
										<h3 className="mb-2 text-[17px] font-serif font-normal tracking-tight text-ink">
											{e.title}
										</h3>
										<p className="text-[13.5px] leading-relaxed text-ink-muted">
											{e.body}
										</p>
									</div>
								</div>
							</Reveal>
						);
					})}
				</div>
			</section>

			<section className="bg-surface">
				<div className="mx-auto max-w-[1280px] px-6 py-16 sm:px-10 sm:py-25">
					<Reveal className="mb-10 border-b border-border pb-5">
						<h2 className="text-2xl font-serif font-normal tracking-tight text-ink">
							Startups built by Bruins
						</h2>
					</Reveal>
					<div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
						{startups.map((v, i) => (
							<Reveal key={v.name} delay={i * 100}>
								<div className="block h-full bg-bg">
									<PlaceholderImage
										label="product shot"
										className="aspect-[16/10] border-b border-border"
									/>
									<div className="px-6 py-6">
										<h3 className="mb-2 text-base font-serif font-normal tracking-tight text-ink">
											{v.name}
										</h3>
										<p className="text-[13.5px] leading-relaxed text-ink-muted">
											{v.body}
										</p>
									</div>
								</div>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			<CtaSection
				heading="Ready to build, or ready to back the builders?"
				description="Whether you're a UCLA student ready to start something, or a company looking to invest in tomorrow's founders, there's a place for you here."
				actions={
					<>
						<LightButton href="/network#join">Join the Network</LightButton>
						<OutlineButton href="/sponsors">Become a Partner</OutlineButton>
					</>
				}
			/>
		</>
	);
}
