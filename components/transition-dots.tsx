"use client";

import { useEffect, useRef } from "react";

const SPACING = 28;
const MAX_RADIUS = 7;
const FILL_MS = 600;
const OUT_MS = 650;

function bezier(x1: number, y1: number, x2: number, y2: number, x: number) {
	const cx = 3 * x1;
	const bx = 3 * (x2 - x1) - cx;
	const ax = 1 - cx - bx;
	const cy = 3 * y1;
	const by = 3 * (y2 - y1) - cy;
	const ay = 1 - cy - by;
	let lo = 0;
	let hi = 1;
	let t = x;
	for (let i = 0; i < 24; i++) {
		const xt = ((ax * t + bx) * t + cx) * t;
		if (xt < x) lo = t;
		else hi = t;
		t = (lo + hi) / 2;
	}
	return ((ay * t + by) * t + cy) * t;
}

function smoothstep(a: number, b: number, v: number) {
	const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
	return t * t * (3 - 2 * t);
}

export function TransitionDots({ phase }: { phase: string }) {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	const phaseRef = useRef(phase);
	const revealAt = useRef<number | null>(null);

	useEffect(() => {
		phaseRef.current = phase;
		revealAt.current = phase === "reveal" ? performance.now() : null;
	}, [phase]);

	const active = phase === "fill" || phase === "wait" || phase === "reveal";

	useEffect(() => {
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !ctx) return;

		if (!active) {
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			return;
		}

		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const w = window.innerWidth;
		const h = canvas.clientHeight || window.innerHeight;
		canvas.width = w * dpr;
		canvas.height = h * dpr;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

		const cols = Math.ceil(w / SPACING);
		const rows = Math.ceil(h / SPACING);
		const t0 = performance.now();
		let raf = 0;

		const BAR = 67;
		const span = h - BAR;
		const rand = (i: number, k: number) => {
			const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
			return v - Math.floor(v);
		};

		const draw = (now: number) => {
			const elapsed = now - t0;
			const p = Math.min(1, elapsed / FILL_MS);
			const front = BAR + bezier(0.22, 1, 0.36, 1, p) * (span + 160);
			ctx.clearRect(0, 0, w, h);
			ctx.fillStyle = "#ffffff";
			let outFront = -1;
			if (revealAt.current !== null) {
				const q = Math.min(1, (now - revealAt.current) / OUT_MS);
				outFront = BAR + bezier(0.5, 0, 0.5, 1, q) * (span + 160);
			}
			const sec = elapsed / 1000;
			for (let row = 0; row < rows; row++) {
				const y = row * SPACING + SPACING / 2;
				if (y < BAR + 6) continue;
				const depth = Math.min(1, (y - BAR) / span);
				for (let col = 0; col < cols; col++) {
					const i = row * cols + col;
					if (rand(i, 1) > 0.04 + 0.9 * depth ** 1.2) continue;
					const x = col * SPACING + SPACING / 2;
					const yy = y;
					const grow =
						smoothstep(0, 160, front - yy) *
						(1 - smoothstep(0, 160, outFront - yy));
					if (grow <= 0) continue;
					const size = (0.25 + 0.75 * depth) * (0.5 + 0.5 * rand(i, 4));
					const shimmer = 0.8 + 0.2 * Math.sin(sec * 3 + rand(i, 5) * 6.28);
					ctx.globalAlpha = (0.2 + 0.6 * depth) * grow;
					ctx.beginPath();
					ctx.arc(x, yy, MAX_RADIUS * size * grow * shimmer, 0, Math.PI * 2);
					ctx.fill();
				}
			}
			raf = requestAnimationFrame(draw);
		};
		raf = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(raf);
	}, [active]);

	return (
		<canvas
			ref={canvasRef}
			aria-hidden
			className="pointer-events-none absolute inset-x-0 top-0 h-[calc(100lvh+env(safe-area-inset-top)+env(safe-area-inset-bottom))] w-full"
		/>
	);
}
