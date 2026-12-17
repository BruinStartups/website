import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { basePath } from "@/lib/base-path";

const whyPartner = [
	{
		title: "Talent pipeline",
		body: "Connect with UCLA's most driven students across engineering, business, and design ahead of recruiting season.",
	},
	{
		title: "Brand visibility",
		body: "Your name in front of an audience of founders and builders at every workshop, showcase, and speaker event.",
	},
	{
		title: "Community goodwill",
		body: "Support hands-on entrepreneurship education and give back to the next generation of company builders.",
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
				heading="Partner with us"
			/>

			<section className="mx-auto max-w-[1280px] px-6 py-16 sm:px-10 sm:py-24">
				<Reveal>
					<div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
						<p className="max-w-[640px] text-[17px] leading-relaxed text-ink-soft">
							Bruin Startups partners with companies, VC firms, and alumni
							to bring resources, mentorship, and opportunity to
							UCLA&apos;s community of founders and builders. Partnering
							puts your brand in front of a highly engaged,
							entrepreneurial student audience.
						</p>
						<a
							href="mailto:partnerships@bruinstartups.org"
							className="inline-block flex-none cursor-pointer bg-accent px-6.5 py-3.5 text-[14.5px] font-semibold text-paper transition-opacity hover:opacity-85"
						>
							Start a conversation
						</a>
					</div>
					<div className="grid grid-cols-1 gap-x-8 gap-y-9 border-t border-line pt-10 sm:grid-cols-3">
						{whyPartner.map((o) => (
							<div key={o.title}>
								<h3 className="mb-2 text-[16.5px] font-display font-medium tracking-tight text-ink">
									{o.title}
								</h3>
								<p className="text-sm leading-relaxed text-ink-soft">
									{o.body}
								</p>
							</div>
						))}
					</div>
				</Reveal>
			</section>
		</>
	);
}
