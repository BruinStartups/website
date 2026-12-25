import { Button } from "@/components/button";
import { PageHeader } from "@/components/page-header";

export default function Portfolio() {
	return (
		<>
			<PageHeader
				heading="Portfolio"
			/>

			<section className="mx-auto flex max-w-[900px] flex-col items-center justify-center px-6 pt-20 pb-24 text-center sm:pt-0 sm:min-h-[50svh] sm:px-10 sm:pb-40">
				<h2 className="text-balance font-serif text-[40px] leading-[1.08] text-ink sm:text-[64px]">
					Our founding cohort is forming.
				</h2>
				<div className="mt-8 sm:mt-10">
					<Button href="/apply" size="lg">
						Apply with your startup
					</Button>
				</div>
			</section>
		</>
	);
}
