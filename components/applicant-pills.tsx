"use client";

import { useEffect, useRef } from "react";

export function ApplicantPills({ items }: { items: string[] }) {
	const refs = useRef<(HTMLLIElement | null)[]>([]);
	const listRef = useRef<HTMLUListElement>(null);

	useEffect(() => {
		let raf = 0;
		const update = () => {
			raf = 0;
			const list = listRef.current;
			if (!list) return;
			const vh = window.innerHeight;
			const rect = list.getBoundingClientRect();
			const narrow = window.innerWidth < 640;
			const progress = Math.min(
				1,
				Math.max(
					0,
					(vh * (narrow ? 0.95 : 0.92) - rect.top) /
						(rect.height * (narrow ? 0.6 : 1) + vh * (narrow ? 0.08 : 0.3)),
				),
			);
			const n = refs.current.length;
			const span = 0.5;
			refs.current.forEach((el, i) => {
				if (!el) return;
				let t: number;
				if (narrow) {
					// Driven by each pill's own screen position: continuous and
					// naturally staggered by row.
					const r = el.getBoundingClientRect();
					// Pills in one row are offset slightly by x so they
					// fill one after another instead of all at once.
					const top = r.top + (r.left / window.innerWidth) * vh * 0.1;
					t = Math.min(1, Math.max(0, (vh * 0.9 - top) / (vh * 0.45)));
				} else {
					const start = n > 1 ? (i / (n - 1)) * (1 - span) : 0;
					t = Math.min(1, Math.max(0, (progress - start) / span));
				}
				const p = t * t * (3 - 2 * t);
				const blue = narrow ? Math.floor(i / 2) % 2 === 1 : i % 2 === 1;
				const rgb = blue ? "46, 94, 160" : "255, 255, 255";
				el.style.backgroundColor = `rgba(${rgb}, ${p})`;
				el.style.borderColor = `color-mix(in srgb, rgb(${rgb}) ${p * 100}%, rgba(255, 255, 255, 0.3))`;
				el.style.color = blue
					? "var(--paper)"
					: `color-mix(in srgb, var(--ink) ${p * 100}%, var(--paper))`;
			});
		};
		const onScroll = () => {
			if (!raf) raf = requestAnimationFrame(update);
		};
		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			if (raf) cancelAnimationFrame(raf);
		};
	}, []);

	return (
		<ul
			ref={listRef}
			className="mt-8 flex flex-wrap gap-1.5 sm:mt-20 sm:gap-4"
		>
			{items.map((item, i) => (
				<li
					key={item}
					ref={(el) => {
						refs.current[i] = el;
					}}
					className={`${i % 2 === 1 ? "hidden sm:block" : ""} rounded-full border border-paper/30 px-3 py-1.5 font-serif text-[13px] leading-tight text-paper sm:px-7 sm:py-3.5 sm:text-[22px]`}
				>
					{item}
				</li>
			))}
		</ul>
	);
}
