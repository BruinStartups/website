export function Label({ children }: { children: React.ReactNode }) {
	return (
		<label className="mb-1.5 block text-[13px] font-medium text-ink-soft">
			{children}
		</label>
	);
}

const fieldClassName =
	"w-full box-border border border-line-strong bg-paper px-3.5 py-3 text-sm text-ink";

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
	return <input {...props} className={fieldClassName} />;
}

export function TextArea(
	props: React.TextareaHTMLAttributes<HTMLTextAreaElement>,
) {
	return <textarea {...props} className={`${fieldClassName} resize-y`} />;
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
	return <select {...props} className={`${fieldClassName} cursor-pointer`} />;
}
