"use client";

import { useEffect, useRef } from "react";

const HEIGHT = 1700;
const STEP = 18;
const GRID = 24;

type Dot = { x: number; y: number; r: number };

function circle(cx: number, cy: number, radius: number): Dot[] {
	const dots: Dot[] = [];
	for (let y = -radius; y <= radius; y += STEP) {
		for (let x = -radius; x <= radius; x += STEP) {
			const d = Math.hypot(x, y);
			if (d > radius) continue;
			dots.push({ x: cx + x, y: cy + y, r: 0.7 + 2.4 * (1 - d / radius) });
		}
	}
	return dots;
}

function triangle(cx: number, cy: number, size: number, rings: number): Dot[] {
	const dots: Dot[] = [];
	for (let k = 0; k < rings; k++) {
		const s = size * (1 - k * 0.28);
		const h = s * 0.866;
		const pts = [
			[cx, cy - (h * 2) / 3],
			[cx + s / 2, cy + h / 3],
			[cx - s / 2, cy + h / 3],
		];
		for (let e = 0; e < 3; e++) {
			const [x1, y1] = pts[e];
			const [x2, y2] = pts[(e + 1) % 3];
			const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / STEP));
			for (let i = 0; i < n; i++) {
				const t = i / n;
				dots.push({
					x: x1 + (x2 - x1) * t,
					y: y1 + (y2 - y1) * t,
					r: 1.6 - k * 0.3,
				});
			}
		}
	}
	return dots;
}

function diamond(cx: number, cy: number, n: number): Dot[] {
	const dots: Dot[] = [];
	for (let i = -n; i <= n; i++) {
		for (let j = -n; j <= n; j++) {
			if (Math.abs(i) + Math.abs(j) > n) continue;
			const edge = Math.abs(i) + Math.abs(j) === n;
			dots.push({ x: cx + (i - j) * STEP * 0.7, y: cy + (i + j) * STEP * 0.7, r: edge ? 2.2 : 1.2 });
		}
	}
	return dots;
}

export function DotShapes() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		const host = canvas?.parentElement?.parentElement;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !host || !ctx) return;

		const reduced = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;

		let w = 0;
		let scale = 1;
		let frame = 0;
		let visible = false;
		let smooth = reduced ? 0.5 : 0;
		let shapes: { dots: Dot[]; speed: number }[] = [];

		const build = () => {
			const narrow = w < 768;
			scale = narrow ? 0.7 : Math.min(1, Math.max(0.5, w / 1400));
			const cy = HEIGHT / 2;
			shapes = narrow
				? [
						{ dots: circle(w * 0.24, cy - 30, 130 * scale), speed: 1 },
						{ dots: triangle(w * 0.76, cy - 10, 230 * scale, 3), speed: 1.35 },
						{ dots: diamond(w * 0.5, cy + 120, 4), speed: 0.75 },
					]
				: [
						{ dots: circle(w * 0.09, cy - 30, 150 * scale), speed: 1 },
						{ dots: triangle(w * 0.9, cy - 10, 260 * scale, 3), speed: 1.35 },
						{ dots: diamond(w * 0.7, cy + 70, 4), speed: 0.75 },
					];
		};

		const resize = () => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			w = host.clientWidth;
			canvas.width = w * dpr;
			canvas.height = HEIGHT * dpr;
			canvas.style.width = `${w}px`;
			canvas.style.height = `${HEIGHT}px`;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			build();
		};

		const draw = () => {
			ctx.clearRect(0, 0, w, HEIGHT);
			const t = Math.min(1, Math.max(0, (smooth - 0.65) / 0.3));
			const k = t * t * (3 - 2 * t);
			const alpha = 0.7 - k * 0.58;
			ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
			const half = HEIGHT / 2;

			for (const shape of shapes) {
				const travel = 900 * shape.speed * scale;
				const dy = (smooth - 0.2) * travel;
				const endDy = 0.8 * travel;
				const grow = 0.55 + Math.min(smooth, 0.65) * 0.7;
				for (const d of shape.dots) {
					let x = d.x;
					let y = d.y + dy;
					let r = d.r * grow * (0.7 + 0.3 * scale);
					if (k > 0) {
						const gx = Math.round((d.x - GRID / 2) / GRID) * GRID + GRID / 2;
						const gy =
							Math.round((d.y + endDy - half - GRID / 2) / GRID) * GRID +
							GRID / 2 +
							half;
						x += (gx - x) * k;
						y += (gy - y) * k;
						r += (1.1 - r) * k;
					}
					if (w < 768) {
						ctx.fillStyle =
							y < half + 90
								? `rgba(20, 19, 17, ${Math.min(0.75, alpha + 0.1)})`
								: `rgba(255, 255, 255, ${alpha})`;
					}
					ctx.beginPath();
					ctx.arc(x, y, Math.max(r, 0.5), 0, Math.PI * 2);
					ctx.fill();
				}
			}
		};

		const loop = () => {
			const rect = host.getBoundingClientRect();
			const vh = window.innerHeight;
			const target = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 1.7)));
			smooth += (target - smooth) * 0.035;
			draw();
			frame = visible ? requestAnimationFrame(loop) : 0;
		};

		resize();
		const resizeObserver = new ResizeObserver(resize);
		resizeObserver.observe(host);

		let observer: IntersectionObserver | null = null;
		if (reduced) {
			draw();
		} else {
			observer = new IntersectionObserver(
				([entry]) => {
					visible = entry.isIntersecting;
					if (visible && !frame) frame = requestAnimationFrame(loop);
				},
				{ rootMargin: "400px 0px 400px 0px" },
			);
			observer.observe(host);
		}

		return () => {
			resizeObserver.disconnect();
			observer?.disconnect();
			if (frame) cancelAnimationFrame(frame);
		};
	}, []);

	return (
		<div
			aria-hidden="true"
			className="pointer-events-none absolute inset-x-0 top-0 -translate-y-1/2 mix-blend-difference max-md:mix-blend-normal"
		>
			<canvas ref={canvasRef} className="block" />
		</div>
	);
}
