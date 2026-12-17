import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { basePath } from "@/lib/base-path";

const membership = [
	{
		title: "Founder matching",
		body: "Paired by skill and stage, not who you already know.",
	},
	{
		title: "Mentorship",
		body: "Alumni, operators, and investors who have built it before.",
	},
	{
		title: "Workshops",
		body: "Fundraising, hiring, and go-to-market, taught firsthand.",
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
				heading="Where UCLA founders find each other"
			/>

			<section className="bg-panel">
				<div className="mx-auto max-w-[800px] px-6 py-16 text-center sm:px-10 sm:py-24">
					<Reveal>
						<h2 className="mb-6 text-pretty font-display text-[40px] font-medium leading-[1.05] tracking-tight text-ink sm:text-[52px] lg:text-[58px]">
							A small circle of Bruins building something.
						</h2>
						<p className="mx-auto max-w-[480px] text-base leading-relaxed text-ink-soft">
							An invite-only community for UCLA&apos;s most driven founders,
							startups, and organizations.
						</p>
						<div className="mt-14 grid grid-cols-1 gap-y-10 border-t border-line pt-10 sm:grid-cols-3 sm:gap-x-16">
							{membership.map((m) => (
								<div key={m.title}>
									<h3 className="mb-2 font-display text-lg font-medium tracking-tight text-ink">
										{m.title}
									</h3>
									<p className="text-sm leading-relaxed text-ink-soft">
										{m.body}
									</p>
								</div>
							))}
						</div>
					</Reveal>
				</div>
			</section>

			<section className="overflow-hidden">
				<div className="mx-auto grid max-w-[1280px] grid-cols-1 lg:grid-cols-2">
					<Reveal className="flex flex-col justify-center px-6 py-16 sm:px-10 sm:py-24 lg:pr-16">
						<h2 className="mb-5 font-display text-[32px] font-medium tracking-tight text-ink sm:text-[38px]">
							Or help run it.
						</h2>
						<p className="mb-6 max-w-[440px] text-base leading-relaxed text-ink-soft">
							The Fall Intern Class is a selective quarter for
							students who want to run the organization from the
							inside.
						</p>
						<Link
							href="/join"
							className="inline-block w-fit cursor-pointer border-b border-ink text-[14.5px] font-semibold text-ink transition-colors hover:border-[#2774AE] hover:text-[#2774AE]"
						>
							See what the role involves
						</Link>
					</Reveal>
					<Reveal
						delay={100}
						className="relative min-h-[320px] lg:mr-[calc(50%-50vw)] lg:min-h-0"
					>
						<Image
							src={`${basePath}/ucla-anderson.jpg`}
							alt="UCLA Anderson School of Management"
							fill
							sizes="(max-width: 1024px) 100vw, 50vw"
							className="object-cover lg:static lg:h-full lg:w-full"
						/>
						<div
							className="absolute inset-x-0 bottom-0 h-20"
							style={{
								backgroundImage:
									"linear-gradient(0deg, color-mix(in oklch, var(--dark) 70%, transparent) 0%, transparent 100%)",
							}}
						/>
						<span className="absolute bottom-4 left-5 text-[13px] font-medium text-paper">
							Fall Intern Class
						</span>
					</Reveal>
				</div>
			</section>
		</>
	);
}
