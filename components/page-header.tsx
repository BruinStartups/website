import { DotGrid } from "@/components/dot-grid";
import { basePath } from "@/lib/base-path";

export function PageHeader({
	heading,
}: {
	heading: React.ReactNode;
}) {
	return (
		<>
			<div className="relative overflow-hidden bg-blue-deep px-6 pt-24 pb-14 text-paper sm:hidden">
				<div
					className="pointer-events-none absolute inset-0"
					style={{
						maskImage: "linear-gradient(to bottom, black 20%, rgba(0,0,0,0.3) 90%)",
						WebkitMaskImage: "linear-gradient(to bottom, black 20%, rgba(0,0,0,0.3) 90%)",
					}}
				>
					<DotGrid dark seed={43} />
				</div>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img
					src={`${basePath}/unicorn.svg`}
					alt=""
					className="relative mx-auto mb-5 h-9 w-auto brightness-0 invert"
				/>
				<h1 className="relative text-balance text-center font-serif text-[44px] leading-[1.02]">
					{heading}
				</h1>
			</div>
		<div className="mx-auto hidden max-w-[760px] px-10 pt-24 pb-20 text-center sm:block">
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img
				src={`${basePath}/unicorn.svg`}
				alt=""
				className="mx-auto mb-7 h-12 w-auto"
			/>
			<h1 className="text-balance font-serif text-[48px] leading-[1.15] text-ink">
				{heading}
			</h1>
			<hr className="m-0 mx-auto mt-10 h-px w-16 border-0 bg-line-strong" />
		</div>
		</>
	);
}
