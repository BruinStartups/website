"use client";

import { useState } from "react";
import { DotArt } from "@/components/dot-art";

type Variant = Parameters<typeof DotArt>[0]["variant"];

export function TermCard({
	label,
	detail,
	art,
	tone,
	dark,
}: {
	label: string;
	detail: string;
	art: Variant;
	tone: string;
	dark: boolean;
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
			className={`group relative flex min-h-[250px] cursor-pointer flex-col justify-between gap-4 overflow-hidden p-5 outline-none sm:min-h-[420px] sm:gap-10 sm:p-12 sm:pb-14 ${tone}`}
		>
			<div className="relative flex flex-1 items-center sm:block sm:flex-none">
				<div className="h-[96px] w-full sm:h-[150px]">
					<DotArt
						variant={art}
						light={dark}
						scale={0.6}
						className="h-auto max-h-full"
					/>
				</div>
			</div>
			<h3 className="relative font-serif text-[26px] leading-tight sm:text-[48px]">
				{label}
			</h3>
			<div
				aria-hidden="true"
				className={`absolute inset-0 flex flex-col justify-between p-5 transition-transform duration-[600ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-focus-visible:translate-y-0 [@media(hover:hover)]:group-hover:translate-y-0 sm:p-12 sm:pb-14 ${
					open ? "translate-y-0" : "translate-y-[101%]"
				} ${dark ? "bg-paper text-ink" : "bg-ink text-paper"}`}
			>
				<p className="max-w-[340px] font-serif text-[19px] leading-[1.2] sm:text-[34px]">
					{detail}
				</p>
				<h3 className="font-serif text-[26px] leading-tight sm:text-[48px]">
					{label}
				</h3>
			</div>
		</div>
	);
}
