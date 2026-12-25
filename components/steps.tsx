export function Steps({
	items,
}: {
	items: { title: string; body: string }[];
}) {
	return (
		<ol className="divide-y divide-line border-y border-line">
			{items.map((item, i) => (
				<li key={item.title} className="flex gap-6 py-7 sm:gap-10">
					<span className="w-8 flex-none text-[15px] font-bold tabular-nums text-blue-deep">
						{String(i + 1).padStart(2, "0")}
					</span>
					<div>
						<h3 className="mb-2 text-[16px] font-bold tracking-tight text-ink">
							{item.title}
						</h3>
						<p className="max-w-[560px] text-[14.5px] leading-relaxed text-ink-soft">
							{item.body}
						</p>
					</div>
				</li>
			))}
		</ol>
	);
}
