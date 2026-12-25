type Variant =
	| "sun"
	| "stairs"
	| "beam"
	| "ring"
	| "wave"
	| "diamond"
	| "coins"
	| "pie"
	| "people"
	| "growth"
	| "check"
	| "target";

const COLS = 26;
const ROWS = 15;
const GAP = 16;

function hash(n: number) {
	const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
	return x - Math.floor(x);
}

function segDist(
	px: number,
	py: number,
	ax: number,
	ay: number,
	bx: number,
	by: number,
) {
	const vx = bx - ax;
	const vy = by - ay;
	const t = Math.max(
		0,
		Math.min(1, ((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy)),
	);
	return Math.hypot(px - (ax + t * vx), py - (ay + t * vy));
}

function weight(variant: Variant, c: number, r: number) {
	const cx = c - (COLS - 1) / 2;
	const cy = r - (ROWS - 1) / 2;
	if (variant === "coins") {
		let w = 0;
		for (let k = 0; k < 4; k++) {
			const e = Math.hypot(cx / 6.8, (cy - (-6 + k * 4)) / 1.45);
			if (e < 1) w = Math.max(w, 0.5 + k * 0.17 - e * 0.15);
		}
		return w;
	}
	if (variant === "pie") {
		const ang = Math.atan2(cy, cx);
		const inSlice = ang > -Math.PI * 0.42 && ang < Math.PI * 0.03;
		const d = Math.hypot(cx, cy);
		if (!inSlice && d < 6.4) return 0.8 - d * 0.03;
		const sx = cx - 1.6;
		const sy = cy + 1.6;
		const sa = Math.atan2(sy, sx);
		const sd = Math.hypot(sx, sy);
		if (sa > -Math.PI * 0.42 && sa < Math.PI * 0.03 && sd < 6.4) return 1;
		return 0;
	}
	if (variant === "people") {
		let w = 0;
		for (const x of [-9, -3, 3, 9]) {
			const head = Math.hypot(cx - x, cy + 3.3);
			if (head < 2.2) w = Math.max(w, 1 - head * 0.2);
			const body = Math.hypot((cx - x) / 2.7, (cy - 3.8) / 4.2);
			if (body < 1 && cy <= 3.8) w = Math.max(w, 0.85 - body * 0.25);
		}
		return w;
	}
	if (variant === "growth") {
		const t = (cx + 12) / 24;
		if (t < 0 || t > 1) return 0;
		const y = 6 - Math.pow(t, 2.3) * 12.5;
		const d = Math.abs(cy - y);
		if (d >= 1.6) return 0;
		const end = t > 0.93 ? 1.25 : 1;
		return Math.min(1, (1 - d / 1.6) * (0.5 + t * 0.7) * end);
	}
	if (variant === "check") {
		const ring = Math.abs(Math.hypot(cx, cy) - 6.4);
		let w = ring < 1.1 ? 1 - ring * 0.7 : 0;
		const d = Math.min(
			segDist(cx, cy, -2.8, 0.2, -0.8, 2.6),
			segDist(cx, cy, -0.8, 2.6, 3.4, -2.6),
		);
		if (d < 1.1) w = Math.max(w, 1 - d * 0.4);
		return w;
	}
	if (variant === "target") {
		const d = Math.hypot(cx, cy);
		for (const rad of [6.6, 4.1]) {
			const e = Math.abs(d - rad);
			if (e < 0.95) return 1 - e * 0.5;
		}
		return d < 1.7 ? 1 : 0;
	}
	if (variant === "sun") {
		const dx = (c - COLS / 2) / (COLS * 0.3);
		const dy = (r - ROWS * 0.62) / (ROWS * 0.55);
		const d = Math.hypot(dx, dy);
		return d < 1 ? 1 - d * d * 0.85 : 0;
	}
	if (variant === "stairs") {
		const steps = 6;
		const stepW = COLS / steps;
		const level = Math.floor(c / stepW) + 1;
		const top = ROWS - Math.round((level / steps) * (ROWS - 1));
		if (r < top) return 0;
		return 0.25 + 0.75 * (1 - (r - top) / (ROWS - top + 1));
	}
	if (variant === "ring") {
		const dx = (c - COLS / 2) / (COLS * 0.36);
		const dy = (r - ROWS / 2) / (ROWS * 0.46);
		const d = Math.hypot(dx, dy);
		return d > 0.55 && d < 1 ? 1 - Math.abs(d - 0.78) * 4 : 0;
	}
	if (variant === "diamond") {
		const dx = Math.abs(c - COLS / 2) / (COLS * 0.3);
		const dy = Math.abs(r - ROWS / 2) / (ROWS * 0.5);
		const d = dx + dy;
		return d < 1 ? 1 - d * 0.8 : 0;
	}
	if (variant === "wave") {
		const center = ROWS / 2 + Math.sin(c * 0.45) * ROWS * 0.28;
		const d = Math.abs(r - center);
		return d < 3.2 ? 1 - d / 3.2 : 0;
	}
	const apexX = COLS * 0.5;
	const spread = (r / ROWS) * COLS * 0.46;
	const dx = Math.abs(c - apexX);
	if (dx > spread) return 0;
	return (1 - dx / (spread + 0.001)) * (0.35 + 0.65 * (1 - r / ROWS));
}

export function DotArt({
	variant,
	className = "",
	light = false,
	scale,
}: {
	variant: Variant;
	className?: string;
	light?: boolean;
	scale?: number;
}) {
	const dots = [];
	let minC = COLS;
	let maxC = 0;
	let minR = ROWS;
	let maxR = 0;
	for (let r = 0; r < ROWS; r++) {
		for (let c = 0; c < COLS; c++) {
			const i = r * COLS + c;
			const w = weight(variant, c, r);
			if (w <= 0) continue;
			minC = Math.min(minC, c);
			maxC = Math.max(maxC, c);
			minR = Math.min(minR, r);
			maxR = Math.max(maxR, r);
			const radius = Number((1.1 + w * 4.4).toFixed(2));
			const blue = w > 0.55 && hash(i + variant.length * 7) > 0.88;
			const twinkle = w > 0.3 && hash(i + 5) > 0.7;
			dots.push(
				<circle
					key={i}
					cx={c * GAP + GAP / 2}
					cy={r * GAP + GAP / 2}
					r={radius}
					fill={
						light
							? blue
								? "#9dbdf5"
								: "var(--paper)"
							: blue
								? "var(--blue)"
								: "var(--ink)"
					}
					opacity={Number((0.28 + w * 0.7).toFixed(2))}
					className={twinkle ? "dot-twinkle" : undefined}
					style={
						twinkle
							? { animationDelay: `${(hash(i + 9) * 4).toFixed(2)}s` }
							: undefined
					}
				/>,
			);
		}
	}
	const vbW = (maxC - minC + 1) * GAP;
	const vbH = (maxR - minR + 1) * GAP;
	return (
		<svg
			viewBox={`${minC * GAP} ${minR * GAP} ${vbW} ${vbH}`}
			className={className}
			style={scale ? { width: vbW * scale, maxWidth: "100%" } : undefined}
			aria-hidden="true"
		>
			{dots}
		</svg>
	);
}
