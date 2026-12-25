import { Button } from "@/components/button";
import { DotArt } from "@/components/dot-art";
import { DotGrid } from "@/components/dot-grid";
import { PageHeader } from "@/components/page-header";
import { PointList, type PointIcon } from "@/components/point-list";

const whyPartner = [
	{
		title: "Talent pipeline",
		points: [
			{ icon: "users", text: "Meet UCLA's top builders" },
			{ icon: "calendar", text: "Before recruiting season" },
			{ icon: "chat", text: "Engineering, business, design" },
		] as { icon: PointIcon; text: string }[],
		art: "people" as const,
		tone: "bg-stone text-ink",
		dark: false,
	},
	{
		title: "Brand visibility",
		points: [
			{ icon: "users", text: "In front of every founder" },
			{ icon: "chat", text: "Workshops and mentor sessions" },
			{ icon: "stage", text: "Demo day" },
		] as { icon: PointIcon; text: string }[],
		art: "beam" as const,
		tone: "bg-blue-deep text-paper",
		dark: true,
	},
	{
		title: "Fund the SAFEs",
		points: [
			{ icon: "coin", text: "A small SAFE for each team" },
			{ icon: "doc", text: "Founder-friendly terms" },
			{ icon: "flag", text: "Every cohort" },
		] as { icon: PointIcon; text: string }[],
		art: "coins" as const,
		tone: "bg-ink text-paper",
		dark: true,
	},
];

export default function Sponsors() {
	return (
		<>
			<PageHeader heading="Partner with us" />

			<section className="grid lg:grid-cols-3">
				{whyPartner.map((item, idx) => (
					<article
						key={item.title}
						className={`relative flex min-h-[460px] flex-col justify-between gap-16 overflow-hidden p-10 sm:min-h-[520px] sm:p-14 lg:min-h-[640px] ${item.tone}`}
					>
						<div
							className="pointer-events-none absolute inset-0"
							style={{
								maskImage:
									"linear-gradient(to bottom, black 30%, rgba(0,0,0,0.3) 80%)",
								WebkitMaskImage:
									"linear-gradient(to bottom, black 30%, rgba(0,0,0,0.3) 80%)",
							}}
						>
							<DotGrid dark={item.dark} seed={idx * 4 + 17} />
						</div>
						<DotArt
							variant={item.art}
							light={item.dark}
							scale={1}
							className="relative h-auto"
						/>
						<div className="relative">
							<h2 className="font-serif text-[40px] leading-[1.05] sm:text-[52px] lg:min-h-[1.05em]">
								{item.title}
							</h2>
							<PointList points={item.points} dark={item.dark} />
						</div>
					</article>
				))}
			</section>

			<section className="relative overflow-hidden bg-blue-deep text-paper">
				<DotGrid dark seed={61} deadZone />
				<div className="relative mx-auto flex min-h-[70svh] max-w-[900px] flex-col items-center justify-center px-6 py-28 text-center sm:px-10">
					<h2 className="text-balance font-serif text-[48px] leading-[1.04] sm:text-[88px]">
						Let&rsquo;s talk.
					</h2>
					<div className="mt-10 sm:mt-14">
						<Button
							href="mailto:partnerships@bruinstartups.org"
							variant="invert"
							size="lg"
						>
							Start a conversation
						</Button>
					</div>
				</div>
			</section>
		</>
	);
}
