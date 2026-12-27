import { PhotoBio } from "@/components/photo-bio";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { PlaceholderImage } from "@/components/placeholder-image";
import { basePath } from "@/lib/base-path";

const team = [
	{
		name: "Rehan Nagabandi",
		role: "President",
		bio: "Leads Bruin Startups and sets the direction of the program.",
		linkedin: "https://www.linkedin.com/in/rehan-nagabandi/",
		photo: "/team/rehan-nagabandi.jpg",
	},
	{
		name: "Rizwaan Bana",
		role: "Executive Vice President",
		bio: "Works with the president, keeps the program running day to day, and maintains the website.",
		linkedin: "https://linkedin.com/in/rizwaanbana",
		website: "https://rizwaan.dev",
		photo: "/team/rizwaan-bana.jpg",
	},
	{
		name: "Sampath Kalagarla",
		role: "Vice President of Technology",
		bio: "Builds and maintains the internal tools behind the program.",
		linkedin: "https://www.linkedin.com/in/sampath-kalagarla/",
		photo: "/team/sampath-kalagarla.jpg",
	},
	{
		name: "Abhinav Garg",
		role: "Vice President of Corporate Relations",
		bio: "Builds relationships with sponsors, companies, and partners.",
		linkedin: "https://www.linkedin.com/in/agargdev/",
		photo: "/team/abhinav-garg.png",
	},
	{
		name: "Jaya Jost",
		role: "Vice President of Growth",
		bio: "Brings new founders and students into the program.",
		linkedin: "https://www.linkedin.com/in/jayajost/",
		photo: "/team/jaya-jost.png",
	},
	{
		name: "Linnea Zhou",
		role: "Vice President of Advising",
		bio: "Connects founders with mentors and advisors.",
		linkedin: "https://www.linkedin.com/in/linnea-zhou/",
		photo: "/team/linnea-zhou.jpg",
	},
	{
		name: "Sasha Cabanillas",
		role: "Vice President of Finance",
		bio: "Manages the budget and the funding for each cohort.",
		linkedin: "https://www.linkedin.com/in/sashacabanillas/",
		photo: "/team/sasha-cabanillas.png",
	},
	{
		name: "Chelsea Zhou",
		role: "Vice President of Marketing",
		bio: "Tells the story of Bruin Startups and its founders.",
		linkedin: "https://www.linkedin.com/in/chelsea-zhou-/",
		photo: "/team/chelsea-zhou.png",
	},
];

export default function Team() {
	return (
		<>
			<PageHeader
				heading="The team"
			/>

			<section>
			<div className="mx-auto max-w-[1280px] px-6 pt-12 pb-20 sm:px-10 sm:pt-0 sm:pb-32">
				<div className="grid grid-cols-1 gap-y-12 sm:grid-cols-3 sm:gap-7 lg:grid-cols-4">
					{team.map((m, i) => (
						<div key={i}>
							<PhotoBio bio={m.bio}>
								{"photo" in m && m.photo ? (
									<Image
										src={`${basePath}${m.photo}`}
										alt={m.name}
										width={400}
										height={400}
										priority={i === 0}
										className="h-full w-full border border-line object-cover grayscale-[0.1]"
									/>
								) : (
									<PlaceholderImage label="headshot" className="h-full w-full" />
								)}
							</PhotoBio>
							<h3 className="break-words font-serif text-[34px] leading-[1.05] tracking-[-0.01em] text-ink sm:text-[26px] sm:leading-tight sm:tracking-normal">
								{m.name}
							</h3>
							<p className="mt-2 mb-4 text-[17px] leading-snug text-ink-soft sm:mt-1.5 sm:mb-3 sm:text-[15px]">
								{m.role}
							</p>
							{(m.linkedin || m.website) && (
								<div className="-ml-2.5 flex items-center gap-1 sm:ml-0 sm:gap-3">
									{m.linkedin && (
										<a
											href={m.linkedin}
											target="_blank"
											rel="noopener noreferrer"
											aria-label={`${m.name} on LinkedIn`}
											className="flex h-11 w-11 cursor-pointer items-center justify-center sm:h-6 sm:w-6 text-ink-faint transition-colors hover:text-blue-deep"
										>
											<svg
												viewBox="0 0 24 24"
												fill="currentColor"
												className="h-6 w-6 sm:h-4 sm:w-4"
											>
												<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
											</svg>
										</a>
									)}
									{m.website && (
										<a
											href={m.website}
											target="_blank"
											rel="noopener noreferrer"
											aria-label={`${m.name}'s website`}
											className="flex h-11 w-11 cursor-pointer items-center justify-center sm:h-6 sm:w-6 text-ink-faint transition-colors hover:text-blue-deep"
										>
											<svg
												viewBox="0 0 24 24"
												fill="none"
												stroke="currentColor"
												strokeWidth="1.8"
												className="h-6 w-6 sm:h-4 sm:w-4"
											>
												<circle cx="12" cy="12" r="9" />
												<path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" />
											</svg>
										</a>
									)}
								</div>
							)}
						</div>
					))}
				</div>
			</div>
			</section>
		</>
	);
}
