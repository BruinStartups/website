"use client";

import { useEffect, useRef } from "react";

const SPACING = 24;

function hash(n: number) {
	const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
	return x - Math.floor(x);
}

function smoothstep(a: number, b: number, x: number) {
	const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
	return t * t * (3 - 2 * t);
}

export function DotGrid({
	dark = false,
	seed = 7,
	deadZone = false,
}: {
	dark?: boolean;
	seed?: number;
	deadZone?: boolean;
}) {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		const host = canvas?.parentElement;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !host || !ctx) return;

		const reduced = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		let w = 0;
		let h = 0;
		let frame = 0;
		let visible = false;

		const resize = () => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			w = host.clientWidth;
			h = host.clientHeight;
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			canvas.style.width = `${w}px`;
			canvas.style.height = `${h}px`;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		};

		const rgb = dark ? "255, 255, 255" : "20, 19, 17";
		const blue = dark ? "110, 160, 235" : "30, 85, 170";
		const baseAlpha = dark ? 0.06 : 0.07;
		const peakAlpha = dark ? 0.75 : 0.6;

		const draw = (now: number) => {
			ctx.clearRect(0, 0, w, h);
			const cols = Math.ceil(w / SPACING);
			const rows = Math.ceil(h / SPACING);

			for (let row = 0; row < rows; row++) {
				for (let col = 0; col < cols; col++) {
					const i = row * cols + col;
					const x = col * SPACING + SPACING / 2;
					const y = row * SPACING + SPACING / 2;
					let open = 1;
					if (deadZone && !(dark && w < 768)) {
						const dx = (x - w / 2) / (w * 0.28);
						const dy = (y - h / 2) / (h * 0.3);
						open = smoothstep(0.85, 1.25, Math.hypot(dx, dy));
					}
					const patch =
						(Math.sin(col * 0.33 + seed) +
							Math.sin(row * 0.29 + seed * 2) +
							Math.sin((col + row) * 0.18 + seed * 3)) /
						3;
					const gate = (dark ? smoothstep(0.05, 0.45, patch) : smoothstep(-0.12, 0.3, patch));
					const r1 = hash(i * 2 + seed);
					const r2 = hash(i * 2 + 1 + seed);
					const t = now * (0.00016 + r1 * 0.00018) + r2 * Math.PI * 2;
					const pulse = reduced
						? r1 > 0.85
							? 1
							: 0
						: Math.max(0, Math.sin(t)) ** (dark ? 14 : 9);
					if (open < 0.02) continue;
					const isBlue = hash(i * 3 + seed + 99) > 0.965;
					const lit = isBlue ? pulse * open : pulse * gate * open;
					const radius = 1.1 + lit * (isBlue ? 1.6 : 1.3);
					const showBlue = isBlue && lit > 0.04;
					const fill = showBlue ? blue : rgb;
					const alpha = showBlue
						? Math.min(1, 0.2 + lit * 0.85)
						: (baseAlpha + lit * peakAlpha) * (0.15 + 0.85 * open);
					ctx.fillStyle = `rgba(${fill}, ${alpha})`;
					ctx.beginPath();
					ctx.arc(x, y, radius, 0, Math.PI * 2);
					ctx.fill();
				}
			}
		};

		const loop = (now: number) => {
			draw(now);
			frame = visible ? requestAnimationFrame(loop) : 0;
		};

		resize();
		const resizeObserver = new ResizeObserver(() => {
			resize();
			if (reduced) draw(0);
		});
		resizeObserver.observe(host);

		let observer: IntersectionObserver | null = null;
		if (reduced) {
			draw(0);
		} else {
			observer = new IntersectionObserver(([entry]) => {
				visible = entry.isIntersecting;
				if (visible && !frame) frame = requestAnimationFrame(loop);
			});
			observer.observe(host);
		}

		return () => {
			resizeObserver.disconnect();
			observer?.disconnect();
			if (frame) cancelAnimationFrame(frame);
		};
	}, [dark, seed, deadZone]);

	return (
		<canvas
			ref={canvasRef}
			aria-hidden="true"
			className="pointer-events-none absolute inset-0"
		/>
	);
}
