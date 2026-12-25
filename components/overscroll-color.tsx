"use client";

import { useEffect, useRef } from "react";

const TOP = "#11458b";
const BOTTOM = "#141311";

export function OverscrollColor() {
	const bottomRef = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const root = document.documentElement;
		let raf = 0;
		const update = () => {
			raf = 0;
			const max = root.scrollHeight - window.innerHeight;
			const ratio = max > 0 ? window.scrollY / max : 0;
			root.style.backgroundColor = ratio > 0.5 ? BOTTOM : TOP;
			if (bottomRef.current) {
				bottomRef.current.style.opacity = ratio > 0.5 ? "1" : "0";
			}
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
			root.style.backgroundColor = "";
		};
	}, []);
	return (
		<div
			ref={bottomRef}
			aria-hidden
			className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] h-[max(env(safe-area-inset-bottom),4px)] bg-ink opacity-0 transition-opacity duration-200"
		/>
	);
}
