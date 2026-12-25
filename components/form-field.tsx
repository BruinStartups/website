export function Field({
	label,
	children,
	className = "",
}: {
	label: string;
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<label className={`block ${className}`}>
			<span className="mb-1 block text-[14px] font-medium text-ink-soft">
				{label}
			</span>
			{children}
		</label>
	);
}

const fieldClassName =
	"block w-full box-border appearance-none rounded-none border-0 border-b border-line-strong bg-transparent px-0 pt-2 pb-3 font-serif text-[24px] leading-snug text-ink shadow-none outline-none! ring-0 transition-colors focus:shadow-[0_1px_0_0_var(--blue-deep)] focus-visible:outline-none! placeholder:text-ink-faint/70 focus:border-blue-deep sm:text-[26px]";

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
	return <input autoComplete="off" {...props} className={fieldClassName} />;
}

export function TextArea(
	props: React.TextareaHTMLAttributes<HTMLTextAreaElement>,
) {
	return <textarea {...props} className={`${fieldClassName} resize-none`} />;
}

export function Choice({
	name,
	options,
}: {
	name: string;
	options: { value: string; label: string }[];
}) {
	return (
		<div className="flex flex-wrap gap-2.5">
			{options.map((o) => (
				<label key={o.value} className="cursor-pointer">
					<input
						type="radio"
						name={name}
						value={o.value}
						className="peer sr-only"
					/>
					<span className="block rounded-full border border-line-strong px-5 py-3 font-serif text-[19px] text-ink-soft transition-colors peer-checked:border-blue-deep peer-checked:bg-blue-deep peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-deep hover:border-ink">
						{o.label}
					</span>
				</label>
			))}
		</div>
	);
}
