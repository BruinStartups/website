import { Hero } from "@/components/hero";
import { PlaceholderImage } from "@/components/placeholder-image";
import { CtaSection, LightButton, OutlineButton } from "@/components/cta-section";
import { basePath } from "@/lib/base-path";

const team = [
	{ name: "Rehan Nagabandi", role: "President", linkedin: "#", website: "#" },
	{ name: "Rizwaan Bana", role: "Executive Vice President", linkedin: "#", website: "#" },
	{ name: "Member Name", role: "Vice President of Operations", linkedin: "#", website: "#" },
	{ name: "Jaya Jost", role: "Vice President of Growth & Community", linkedin: "#", website: "#" },
	{ name: "Member Name", role: "Vice President of Corporate Relations", linkedin: "#", website: "#" },
	{ name: "Member Name", role: "Vice President of Finance", linkedin: "#", website: "#" },
	{ name: "Member Name", role: "Vice President of Professional Development", linkedin: "#", website: "#" },
	{ name: "Member Name", role: "Vice President of Recruitment", linkedin: "#", website: "#" },
];

export default function About() {
	return (
		<>
			<Hero
				image={{
					src: `${basePath}/ucla-field.jpg`,
					alt: "UCLA campus field",
				}}
				heading="Building the network for UCLA founders."
				headingClassName="text-[38px] leading-[1.15] sm:text-[50px] sm:leading-[1.12] lg:text-[58px] lg:leading-[1.08]"
			/>

			<section className="mx-auto max-w-[1280px] px-6 py-16 sm:px-10 sm:py-25">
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
							<p className="mb-2 text-[13px] font-semibold text-ink-faint">
								{m.role}
							</p>
							<div className="flex items-center gap-3">
								<a
									href={m.linkedin}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`${m.name} on LinkedIn`}
									className="cursor-pointer text-ink-faint transition-colors hover:text-accent"
								>
									<svg
										viewBox="0 0 24 24"
										fill="currentColor"
										className="h-4 w-4"
									>
										<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
									</svg>
								</a>
								<a
									href={m.website}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`${m.name}'s website`}
									className="cursor-pointer text-ink-faint transition-colors hover:text-accent"
								>
									<svg
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="1.8"
										className="h-4 w-4"
									>
										<circle cx="12" cy="12" r="9" />
										<path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" />
									</svg>
								</a>
							</div>
						</div>
					))}
				</div>
			</section>

			<CtaSection
				heading="Curious what we're building?"
				actions={
					<>
						<LightButton href="/network#join">Join the Network</LightButton>
						<OutlineButton href="/network">Explore the Network</OutlineButton>
					</>
				}
			/>
		</>
	);
}
