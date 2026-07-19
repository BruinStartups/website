import { Hero } from "@/components/hero";
import { PlaceholderImage } from "@/components/placeholder-image";
import { CtaSection, LightButton, OutlineButton } from "@/components/cta-section";
import { basePath } from "@/lib/base-path";

const team = [
	{ name: "Rehan Nagabandi", role: "President" },
	{ name: "Rizwaan Bana", role: "Executive Vice President" },
	{ name: "Member Name", role: "Vice President of Operations" },
	{ name: "Jaya Jost", role: "Vice President of Growth & Community" },
	{ name: "Member Name", role: "Vice President of Corporate Relations" },
	{ name: "Member Name", role: "Vice President of Finance" },
	{ name: "Member Name", role: "Vice President of Professional Development" },
	{ name: "Member Name", role: "Vice President of Recruitment" },
];

export default function About() {
	return (
		<>
			<Hero
				image={{
					src: `${basePath}/ucla-field.jpg`,
					alt: "UCLA campus field",
				}}
				heading="Building UCLA's community of student founders."
				headingClassName="text-[38px] leading-[1.15] sm:text-[50px] sm:leading-[1.12] lg:text-[58px] lg:leading-[1.08]"
			/>

			<section className="mx-auto max-w-[1280px] px-6 py-16 sm:px-10 sm:py-20">
				<p className="max-w-[760px] text-[17px] leading-relaxed text-ink-secondary">
					Bruin Startups exists to build a community of student founders,
					builders, designers, engineers, and innovators at UCLA. We provide
					opportunities to explore entrepreneurship through educational
					workshops, startup showcases, networking events, collaborative
					projects, mentorship, speaker events, and founder resources, open
					to students of all majors and experience levels.
				</p>
			</section>

			<section className="mx-auto max-w-[1280px] px-6 py-16 sm:px-10 sm:py-25">
				<h2 className="mb-11 text-[28px] font-serif font-normal tracking-tight text-ink">
					Meet the team.
				</h2>
				<div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 sm:gap-7 lg:grid-cols-4">
					{team.map((m, i) => (
						<div key={i}>
							<PlaceholderImage
								label="headshot"
								className="mb-4 aspect-square"
							/>
							<h3 className="mb-0.75 text-[15px] font-serif font-normal tracking-tight text-ink">
								{m.name}
							</h3>
							<p className="text-[13px] font-semibold text-ink-faint">
								{m.role}
							</p>
						</div>
					))}
				</div>
			</section>

			<CtaSection
				heading="Curious what we're building?"
				actions={
					<>
						<LightButton href="/join">Join the Club</LightButton>
						<OutlineButton href="/programs">Explore Programs</OutlineButton>
					</>
				}
			/>
		</>
	);
}
