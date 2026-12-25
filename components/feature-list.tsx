export function FeatureList({
	items,
}: {
	items: { title: string; body: string }[];
}) {
	return (
		<div className="divide-y divide-line border-y border-line">
			{items.map((item) => (
				<div
					key={item.title}
					className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[220px_1fr] sm:gap-10"
				>
					<h3 className="text-[15px] font-bold tracking-tight text-ink">
						{item.title}
					</h3>
					<p className="max-w-[560px] text-[14.5px] leading-relaxed text-ink-soft">
						{item.body}
					</p>
				</div>
			))}
		</div>
	);
}
