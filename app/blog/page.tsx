import Link from "next/link";
import { Hero } from "@/components/hero";
import { PlaceholderImage } from "@/components/placeholder-image";
import { CtaSection, LightButton } from "@/components/cta-section";
import { getAllPosts, getFeaturedPost } from "@/lib/blog";
import { basePath } from "@/lib/base-path";

export default function Blog() {
	const featured = getFeaturedPost();
	const posts = getAllPosts().filter((p) => !p.featured);

	return (
		<>
			<Hero
				image={{
					src: `${basePath}/ucla-field.jpg`,
					alt: "UCLA campus field",
				}}
				heading="Notes from the community."
			/>

			<section className="mx-auto max-w-[1280px] px-6 pt-16 pb-12 sm:px-10 sm:pt-22 sm:pb-15">
				<div className="max-w-[700px]">
					<p className="text-[17px] leading-relaxed text-ink-secondary">
						Recaps, founder interviews, and lessons from workshops, written
						by the network.
					</p>
				</div>
			</section>

			{featured && (
				<section className="mx-auto max-w-[1280px] px-6 pb-12 sm:px-10 sm:pb-15">
					<Link
						href={`/blog/${featured.slug}`}
						className="group grid grid-cols-1 items-center gap-6 border border-border p-2 transition-colors hover:border-border-strong sm:grid-cols-2 sm:gap-11"
					>
						<PlaceholderImage
							label="featured image"
							className="aspect-[16/10] transition-opacity group-hover:opacity-80"
						/>
						<div className="px-2 pb-4 sm:px-0 sm:py-6 sm:pr-8">
							<div className="mb-3 text-[11.5px] font-semibold text-ink-faint">
								Featured
							</div>
							<h2 className="mb-3 text-[20px] font-serif font-normal tracking-tight text-ink sm:text-[23px]">
								{featured.title}
							</h2>
							<p className="mb-3.5 text-[14.5px] leading-relaxed text-ink-muted">
								{featured.excerpt}
							</p>
							<span className="text-[12.5px] text-ink-faint">
								{featured.date}
							</span>
						</div>
					</Link>
				</section>
			)}

			<section className="mx-auto max-w-[1280px] px-6 pb-16 sm:px-10 sm:pb-27.5">
				<div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
					{posts.map((p) => (
						<Link
							href={`/blog/${p.slug}`}
							key={p.slug}
							className="group block bg-bg"
						>
							<PlaceholderImage
								label="post image"
								className="aspect-[16/10] border-b border-border transition-opacity group-hover:opacity-80"
							/>
							<div className="px-6 py-5.5">
								<div className="mb-2.5 text-[11px] font-semibold text-ink-faint">
									{p.category}
								</div>
								<h3 className="mb-2 text-base font-serif font-normal tracking-tight text-ink">
									{p.title}
								</h3>
								<p className="text-[12.5px] text-ink-faint">{p.date}</p>
							</div>
						</Link>
					))}
				</div>
			</section>

			<CtaSection
				heading="Get new posts in your inbox."
				actions={
					<LightButton href="/contact">Join Our Mailing List</LightButton>
				}
			/>
		</>
	);
}
