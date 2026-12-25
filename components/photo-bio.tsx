"use client";

import { useState } from "react";

export function PhotoBio({
	bio,
	children,
}: {
	bio: string;
	children: React.ReactNode;
}) {
	const [open, setOpen] = useState(false);
	return (
		<div
			role="button"
			tabIndex={0}
			aria-expanded={open}
			onClick={() => setOpen((v) => !v)}
			onKeyDown={(e) => {
				if (e.key === "Enter" || e.key === " ") {
					e.preventDefault();
					setOpen((v) => !v);
				}
			}}
			className="group relative mb-4 aspect-square cursor-pointer overflow-hidden outline-none"
		>
			{children}
			<div
				aria-hidden="true"
				className={`absolute inset-0 flex flex-col justify-end bg-ink p-5 text-paper transition-transform duration-[600ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-focus-visible:translate-y-0 [@media(hover:hover)]:group-hover:translate-y-0 sm:p-6 ${
					open ? "translate-y-0" : "translate-y-[101%]"
				}`}
			>
				<p className="font-serif text-[22px] leading-[1.25] sm:text-[24px]">
					{bio}
				</p>
			</div>
		</div>
	);
}
