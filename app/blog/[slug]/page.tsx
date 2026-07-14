import Link from "next/link";
import { notFound } from "next/navigation";
import { PlaceholderImage } from "@/components/placeholder-image";
import { CtaSection, LightButton } from "@/components/cta-section";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

export async function generateStaticParams() {
	return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function BlogPost({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const post = getPostBySlug(slug);

	if (!post) {
		notFound();
	}

	const morePosts = getAllPosts()
		.filter((p) => p.slug !== post.slug)
		.slice(0, 3);

	return (
		<>
			<article className="mx-auto max-w-[760px] px-6 pt-16 pb-16 sm:px-10 sm:pt-22 sm:pb-20">
				<Link
					href="/blog"
					className="mb-8 inline-block text-[13px] font-semibold text-ink-faint hover:text-ink"
				>
					&larr; Back to all posts
				</Link>

				<div className="mb-4 flex items-center gap-3 text-[12.5px] font-semibold text-ink-faint">
					<span>{post.category}</span>
					<span>&middot;</span>
					<span>{post.date}</span>
				</div>

				<h1 className="mb-6 text-pretty text-[30px] leading-[1.2] font-serif font-normal tracking-tight text-ink sm:text-[38px] sm:leading-[1.15]">
					{post.title}
				</h1>

				<div className="mb-10 flex items-center gap-2 border-b border-border pb-8 text-[13.5px] text-ink-muted">
					<span>By {post.author}</span>
				</div>

				<PlaceholderImage
					label="post image"
					className="mb-10 aspect-[16/9]"
				/>

				<div
					className="blog-content"
					dangerouslySetInnerHTML={{ __html: post.html }}
				/>
			</article>

			{morePosts.length > 0 && (
				<section className="mx-auto max-w-[1280px] px-6 pb-16 sm:px-10 sm:pb-25">
					<h2 className="mb-11 border-b border-border pb-5 text-[28px] font-serif font-normal tracking-tight text-ink">
						More from the blog.
					</h2>
					<div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
						{morePosts.map((p) => (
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
			)}

			<CtaSection
				heading="Get new posts in your inbox."
				actions={
					<LightButton href="/contact">Join Our Mailing List</LightButton>
				}
			/>
		</>
	);
}
