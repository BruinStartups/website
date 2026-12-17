"use client";

import { useEffect, useRef, useState } from "react";

export function Reveal({
	children,
	className = "",
	delay = 0,
}: {
	children: React.ReactNode;
	className?: string;
	delay?: number;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const [visible, setVisible] = useState(false);
	const [instant, setInstant] = useState(false);

	useEffect(() => {
		const node = ref.current;
		if (!node) return;

		const rect = node.getBoundingClientRect();
		const alreadyInView = rect.top < window.innerHeight - 80 && rect.bottom > 0;
		if (alreadyInView) {
			setInstant(true);
			setVisible(true);
			return;
		}

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setVisible(true);
					observer.disconnect();
				}
			},
			{ threshold: 0.15, rootMargin: "0px 0px -80px 0px" },
		);

		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	return (
		<div
			ref={ref}
			className={`${instant ? "" : "transition-all duration-700 ease-out"} ${
				visible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
			} ${className}`}
			style={delay && !instant ? { transitionDelay: `${delay}ms` } : undefined}
		>
			{children}
		</div>
	);
}
