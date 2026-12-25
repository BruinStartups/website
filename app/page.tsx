import { Button } from "@/components/button";
import { DotShapes } from "@/components/dot-shapes";
import { ApplicantPills } from "@/components/applicant-pills";
import { DotGrid } from "@/components/dot-grid";
import { CaptionedPhoto } from "@/components/captioned-photo";
import { basePath } from "@/lib/base-path";

const who = [
	"CS sophomore",
	"Pre-med building a health app",
	"Two roommates with an idea",
	"Recent grad",
	"Econ senior with first customers",
	"Neuroscience major building a lab tool",
	"Film student",
	"Anderson MBA",
	"Transfer student building an app",
];

export default function Home() {
	return (
		<>
			<section className="relative flex min-h-[calc(100lvh+env(safe-area-inset-bottom))] flex-col items-center justify-center px-6 py-24 text-center sm:px-10">
				<DotGrid deadZone />
				<div className="relative mx-auto max-w-[900px]">
					<div className="mb-10 flex items-center justify-center gap-5 sm:gap-6">
						<hr className="m-0 h-px w-10 border-0 bg-line-strong sm:w-16" />
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img
							src={`${basePath}/textmark-split.svg`}
							alt="Bruin Startups"
							className="h-7 w-auto sm:h-9"
						/>
						<hr className="m-0 h-px w-10 border-0 bg-line-strong sm:w-16" />
					</div>
					<h1 className="text-balance font-serif text-[40px] leading-[1.15] text-ink sm:text-[56px] lg:text-[62px]">
						UCLA’s premier accelerator for{" "}
						<em className="italic">student founders</em>.
					</h1>
					<div className="mt-10 flex flex-wrap items-center justify-center gap-7">
						<Button href="/apply" id="hero-apply" variant="blue" size="lg">
							Apply
						</Button>
						<Button href="#how-it-works" variant="outline" size="lg">
							See how it works
						</Button>
					</div>
				</div>
			</section>

			<section className="px-3 pt-16 pb-3 sm:px-4 sm:pt-0 sm:pb-4">
				<div className="mx-auto grid max-w-[1600px] gap-3 sm:gap-4 lg:h-[112svh] lg:grid-cols-[1.15fr_1fr] lg:grid-rows-2">
					{[
						{
							src: "ucla-bkgd.jpg",
							alt: "A sunlit brick arcade on the UCLA campus",
							caption: "Where most of us meet",
							cls: "aspect-[4/5] lg:row-span-2 lg:aspect-auto",
						},
						{
							src: "ucla-anderson.jpg",
							alt: "A brick building at UCLA behind a tree, with a staircase in front",
							caption: "Demo days happen nearby",
							cls: "aspect-[16/10] lg:aspect-auto",
						},
						{
							src: "ucla-steps.jpg",
							alt: "A long brick staircase on the UCLA campus, with students on the quad",
							caption: "Up the stairs, one cohort at a time",
							cls: "aspect-[16/10] lg:aspect-auto",
						},
					].map((photo) => (
							<CaptionedPhoto
								key={photo.src}
								src={photo.src}
								alt={photo.alt}
								caption={photo.caption}
								className={photo.cls}
							/>
						))}
				</div>
			</section>

			<section className="px-3 pb-3 sm:px-4 sm:pb-4">
				<div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-3 sm:gap-4 lg:h-[92svh] lg:grid-cols-3 lg:grid-rows-2">
					{[
						["ucla-detail-1.jpg", "Stone columns along a brick arcade at UCLA", "Study spots", "lg:row-span-2"],
						["ucla-detail-2.jpg", "Receding brick arches and hanging lanterns", "Late nights on campus", "lg:row-span-2"],
						["ucla-detail-3.jpg", "A brick building with a staircase at UCLA", "Brick and stairs", ""],
						["ucla-detail-4.jpg", "A brick walkway leading to the steps on the UCLA quad", "The walk to class", ""],
					].map(([file, alt, caption, span]) => (
							<CaptionedPhoto
								key={file}
								src={file}
								alt={alt}
								caption={caption}
								className={`aspect-square lg:aspect-auto ${span}`}
							/>
						))}
				</div>
			</section>

			<section id="how-it-works">
				<div className="mx-auto max-w-[1280px] px-10 py-20 sm:px-20 sm:py-28 lg:px-32">
					<p className="max-w-[760px] text-balance font-serif text-[26px] leading-[1.3] text-ink sm:text-[36px]">
						Four cohorts a year, each running 8 to 10 weeks, for teams of one
						to four founders. Eight students run it. There is no faculty.
					</p>
					<div className="mt-8 sm:mt-10">
						<Button href="/program" size="sm">
							See the full program
						</Button>
					</div>
				</div>
			</section>

			<section
				className="relative bg-ink text-paper"
				style={{ clipPath: "inset(-900px 0 0 0)" }}
			>
				<DotGrid dark seed={3} deadZone />
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-x-0 top-0 h-60 overflow-hidden sm:h-72"
				>
					<svg
						viewBox="0 0 1440 400"
						preserveAspectRatio="none"
						className="absolute -top-20 -left-10 h-[400px] w-[calc(100%+5rem)] blur-[22px]"
					>
						<path
							d="M0,0 H1440 V150 C1250,235 1100,105 900,185 C700,255 520,135 330,205 C200,245 100,165 0,215 Z"
							fill="var(--cream)"
						/>
					</svg>
				</div>
				<DotShapes />
				<div className="relative mx-auto max-w-[1280px] px-6 pt-56 pb-28 sm:px-20 sm:pt-80 sm:pb-44 lg:px-32">
					<h2 className="max-w-[820px] text-balance font-serif text-[34px] leading-[1.1] sm:text-[64px]">
						Built for founders who are already building.
					</h2>
					<ApplicantPills items={who} />
				</div>
			</section>
		</>
	);
}
