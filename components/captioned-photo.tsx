"use client";

import { useState } from "react";
import { basePath } from "@/lib/base-path";

type CaptionedPhotoProps = {
	src: string;
	alt: string;
	caption: string;
	className?: string;
};

export function CaptionedPhoto({ src, alt, caption, className = "" }: CaptionedPhotoProps) {
	const [open, setOpen] = useState(false);
	return (
		<figure
			onClick={() => setOpen((o) => !o)}
			data-open={open}
			className={`group relative m-0 cursor-pointer overflow-hidden bg-stone ${className}`}
		>
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img
				src={`${basePath}/${src}`}
				alt={alt}
				loading="lazy"
				className="h-full w-full object-cover transition-transform duration-500 ease-out group-data-[open=true]:scale-[1.035] [@media(hover:hover)]:group-hover:scale-[1.035]"
			/>
			<figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink/75 to-transparent px-4 pt-14 pb-3 font-serif text-[16px] italic text-paper opacity-0 transition-all duration-300 ease-out group-data-[open=true]:translate-y-0 group-data-[open=true]:opacity-100 sm:px-5 sm:pb-4 sm:text-[17px] [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
				{caption}
			</figcaption>
		</figure>
	);
}
