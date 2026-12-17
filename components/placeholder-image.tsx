export function PlaceholderImage({
	label,
	className = "",
}: {
	label: string;
	className?: string;
}) {
	return (
		<div
			className={`flex items-end border border-line bg-placeholder p-3 ${className}`}
		>
			<span className="text-[11px] text-ink-faint">{label}</span>
		</div>
	);
}
