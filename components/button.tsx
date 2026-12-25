import Link from "next/link";

const sizes = {
	sm: "px-5 py-2.5 text-[11.5px] font-bold tracking-wide uppercase lg:px-6 lg:py-3 lg:text-[12.5px]",
	md: "px-6 py-2.5 text-[14.5px] font-semibold",
	lg: "px-8 py-4 font-serif text-[19px] italic",
};

const variants = {
	primary: "rounded-full bg-ink text-paper hover:bg-ink/85",
	blue: "rounded-full bg-blue-deep text-paper hover:bg-blue-darker",
	outline:
		"rounded-full border border-line-strong text-ink-soft hover:border-ink hover:bg-ink hover:text-paper",
	invert: "rounded-full bg-paper text-ink hover:bg-paper/85",
	link: "text-[14.5px] text-ink underline decoration-line-strong underline-offset-4 hover:text-blue-deep hover:decoration-blue-deep",
	"link-invert":
		"text-[14.5px] text-paper underline decoration-paper/40 underline-offset-4 hover:decoration-paper",
};

const unsized: (keyof typeof variants)[] = ["link", "link-invert"];

export function Button({
	href,
	variant = "primary",
	size = "md",
	className = "",
	children,
	...props
}: {
	href: string;
	variant?: keyof typeof variants;
	size?: keyof typeof sizes;
	className?: string;
	children: React.ReactNode;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
	const isExternal = href.startsWith("mailto:") || href.startsWith("http");
	const classes = `inline-block cursor-pointer transition-colors ${
		unsized.includes(variant) ? "" : sizes[size]
	} ${variants[variant]} ${className}`;

	if (isExternal) {
		return (
			<a href={href} className={classes} {...props}>
				{children}
			</a>
		);
	}

	return (
		<Link href={href} className={classes} {...props}>
			{children}
		</Link>
	);
}
