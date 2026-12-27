"use client";

import { Button } from "@/components/button";
import { useEffect, useRef, useState } from "react";
import { DotArt } from "@/components/dot-art";
import { DotGrid } from "@/components/dot-grid";
import { PointList } from "@/components/point-list";

type Art = Parameters<typeof DotArt>[0]["variant"];

type Question = {
	prompt: string;
	art: Art;
	name: string;
	kind: "text" | "email" | "area" | "choice";
	placeholder?: string;
	options?: string[];
	required?: boolean;
	min?: number;
	max: number;
};

const questions: Question[] = [
	{ prompt: "First, what should we call you?", art: "sun", name: "name", kind: "text", placeholder: "Jane Bruin", required: true, min: 2, max: 60 },
	{ prompt: "Where can we reach you?", art: "wave", name: "email", kind: "email", placeholder: "jbruin@g.ucla.edu", required: true, max: 120 },
	{ prompt: "Where are you in school?", art: "stairs", name: "year", kind: "choice", options: ["First-year", "Sophomore", "Junior", "Senior", "Grad student", "Recent grad"], required: true, max: 40 },
	{ prompt: "What do you study?", art: "check", name: "major", kind: "text", placeholder: "Your major", max: 80 },
	{ prompt: "What is your startup called?", art: "ring", name: "startup", kind: "text", placeholder: "A working title is fine", required: true, min: 1, max: 80 },
	{ prompt: "Describe it in one sentence.", art: "beam", name: "pitch", kind: "text", placeholder: "We help ... do ...", required: true, min: 15, max: 140 },
	{ prompt: "Who has the problem you are solving?", art: "people", name: "who", kind: "area", placeholder: "Who they are, and how it hurts.", required: true, min: 20, max: 400 },
	{ prompt: "How far along are you?", art: "growth", name: "stage", kind: "choice", options: ["Just an idea", "Building it", "Early users", "Early revenue"], required: true, max: 40 },
	{ prompt: "What have you built so far?", art: "diamond", name: "built", kind: "area", placeholder: "Anything real counts.", max: 600 },
	{ prompt: "Who is on your team?", art: "people", name: "team", kind: "choice", options: ["Just me", "Two of us", "Three of us", "Four of us"], max: 40 },
	{ prompt: "Anything we should look at?", art: "pie", name: "links", kind: "text", placeholder: "A site, demo, or deck. Optional.", max: 200 },
	{ prompt: "Why Bruin Startups, and why now?", art: "target", name: "why", kind: "area", placeholder: "What would ten weeks change?", required: true, min: 30, max: 600 },
];

const points = [
	{ icon: "doc" as const, text: "No pitch deck needed" },
	{ icon: "calendar" as const, text: "Reviewed on a rolling basis" },
	{ icon: "clock" as const, text: "Hear back within two weeks" },
];

const N = questions.length;
const LAST = N + 1;
const THANKS = N + 2;
const arts: Art[] = ["sun", ...questions.map((q) => q.art), "check", "sun"];

const inputClass =
	"block w-full appearance-none rounded-none border-0 border-b-2 border-blue-deep/25 bg-transparent px-0 pt-2 pb-3 font-serif text-[30px] leading-snug text-blue-deep shadow-none outline-none! ring-0 transition-colors duration-100 placeholder:text-ink-faint/60 focus:border-blue-deep sm:text-[42px]";

const slide = "absolute inset-0 flex flex-col justify-center px-6 pt-16 pb-24 transition-transform duration-[750ms] ease-[cubic-bezier(0.65,0,0.35,1)] will-change-transform sm:px-14 lg:px-20";

export function ApplyFlow() {
	const [step, setStep] = useState(0);
	const [answers, setAnswers] = useState<Record<string, string>>({});
	const [error, setError] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [done, setDone] = useState(false);
	const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
	const timer = useRef(0);

	const validate = (i: number) => {
		const q = questions[i - 1];
		if (!q) return "";
		const v = (answers[q.name] ?? "").trim();
		if (q.required && !v) {
			return q.kind === "choice" ? "Pick one to continue." : "Please fill this in.";
		}
		if (v && q.min && v.length < q.min) {
			return `A little more, please (at least ${q.min} characters).`;
		}
		if (v.length > q.max) return `Keep it under ${q.max} characters.`;
		if (q.name === "links" && v && !v.includes(".")) {
			return "That does not look like a link.";
		}
		if (q.kind === "email" && v) {
			if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
				return "That email does not look right.";
			}
			if (!/@([a-z0-9-]+\.)*ucla\.edu$/i.test(v)) {
				return "You need a UCLA email to apply (ending in ucla.edu).";
			}
		}
		return "";
	};

	const goTo = (to: number) => {
		setError("");
		if (done) return;
		setStep(Math.max(0, Math.min(LAST, to)));
	};

	// Mocked submission: no network request is made yet.
	const submit = (e: React.FormEvent) => {
		e.preventDefault();
		if (submitting || done) return;
		for (let i = 1; i <= N; i++) {
			const msg = validate(i);
			if (msg) {
				setStep(i);
				setError(msg);
				return;
			}
		}
		setSubmitting(true);
		window.setTimeout(() => {
			setSubmitting(false);
			setDone(true);
			setError("");
			setStep(THANKS);
		}, 1300);
	};

	const next = () => {
		const msg = validate(step);
		if (msg) {
			setError(msg);
			return;
		}
		goTo(step + 1);
	};

	useEffect(() => {
		if (window.innerWidth >= 1024) return;
		// iOS scrolls the page to reveal the focused field when the keyboard
		// opens; bring the stage back to the top on every step change.
		const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
		toTop();
		const id = window.setTimeout(toTop, 650);
		return () => window.clearTimeout(id);
	}, [step]);

	useEffect(() => {
		const id = window.setTimeout(() => {
			const el = stepRefs.current[step]?.querySelector<HTMLElement>("input[type=text],input[type=email],textarea");
			el?.focus({ preventScroll: true });
		}, 500);
		return () => window.clearTimeout(id);
	}, [step]);

	useEffect(() => () => window.clearTimeout(timer.current), []);

	const choose = (q: Question, value: string) => {
		setAnswers((a) => ({ ...a, [q.name]: value }));
		setError("");
		window.clearTimeout(timer.current);
		timer.current = window.setTimeout(() => setStep((s) => Math.min(LAST, s + 1)), 380);
	};

	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			const t = e.target as HTMLElement;
			if (t.closest("input, textarea")) return;
			const q = questions[step - 1];
			if (q?.kind === "choice" && q.options) {
				const idx = e.key.toUpperCase().charCodeAt(0) - 65;
				if (e.key.length === 1 && idx >= 0 && idx < q.options.length) {
					choose(q, q.options[idx]);
					return;
				}
			}
			if (e.key === "Enter" && !t.closest("button")) {
				e.preventDefault();
				next();
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [step, answers]);

	const stateOf = (i: number) =>
		i === step
			? "translate-y-0"
			: i < step
				? "-translate-y-full pointer-events-none"
				: "translate-y-full pointer-events-none";

	const okButton = (label = "OK") => (
		<div className={`mt-12 flex items-center gap-4 sm:mt-14 ${label === "Start" ? "max-lg:justify-center" : ""}`}>
			<button
				type="button"
				onClick={next}
				className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-none px-7 py-3.5 text-[18px] font-semibold transition-colors duration-100 ${label === "Start" ? "bg-blue-deep text-paper hover:bg-ink max-lg:bg-paper max-lg:text-blue-deep max-lg:hover:bg-paper/85" : "bg-blue-deep text-paper hover:bg-ink"}`}
			>
				{label}
				{label === "OK" && <svg viewBox="0 0 14 14" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
					<path d="M2.5 7.5l3 3 6-7" />
				</svg>}
			</button>
			<span className="hidden font-serif text-[18px] text-ink-faint italic lg:inline">
				or press enter
			</span>
		</div>
	);

	const errorLine = (
		<p
			role="alert"
			className={`mt-4 text-[16px] text-[#b3261e] transition-all duration-300 ${error ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"}`}
		>
			{error || " "}
		</p>
	);

	return (
		<section className="grid lg:grid-cols-[5fr_6fr]">
			<div className="relative hidden overflow-hidden bg-blue-deep px-16 pt-36 pb-16 text-paper lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-between lg:self-start">
				<div
					className="pointer-events-none absolute inset-0"
					style={{
						maskImage: "linear-gradient(to bottom, black 20%, rgba(0,0,0,0.3) 90%)",
						WebkitMaskImage: "linear-gradient(to bottom, black 20%, rgba(0,0,0,0.3) 90%)",
					}}
				>
					<DotGrid dark seed={43} />
				</div>
				<div className="relative h-[260px]">
					{arts.map((a, i) => (
						<div
							key={`${a}-${i}`}
							className={`absolute inset-y-0 left-0 w-[260px] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
								i === step ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-95 opacity-0"
							}`}
						>
							<DotArt variant={a} light scale={0.9} className="h-auto max-h-full" />
						</div>
					))}
				</div>
				<div className="relative">
					<PointList points={points} dark />
				</div>
			</div>

			<form
				onSubmit={submit}
				className="relative h-svh overflow-hidden bg-cream"
			>
				<div className="absolute inset-x-0 top-0 z-10 h-1 bg-ink/10">
					<div
						className="h-full origin-left bg-blue-deep transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
						style={{ transform: `scaleX(${Math.min(1, step / LAST)})` }}
					/>
				</div>

				<div
					ref={(el) => {
						stepRefs.current[0] = el;
					}}
					inert={step !== 0}
					className={`${slide} ${stateOf(0)} max-lg:overflow-hidden max-lg:bg-blue-deep max-lg:text-paper`}
				>
					<div
						className="pointer-events-none absolute inset-0 lg:hidden"
						style={{
							maskImage: "linear-gradient(to bottom, black 20%, rgba(0,0,0,0.3) 90%)",
							WebkitMaskImage: "linear-gradient(to bottom, black 20%, rgba(0,0,0,0.3) 90%)",
						}}
					>
						<DotGrid dark seed={43} />
					</div>
					<div className="relative mx-auto w-full max-w-[680px]">
						<h1 className="text-balance font-serif text-[44px] leading-[1.02] text-ink max-lg:text-center max-lg:text-paper sm:text-[64px]">
							Tell us what you’re building.
						</h1>
						<div className="flex justify-center lg:hidden">
							<PointList points={points} dark />
						</div>
						{okButton("Start")}
					</div>
				</div>

				{questions.map((q, qi) => {
					const i = qi + 1;
					const value = answers[q.name] ?? "";
					return (
						<div
							key={q.name}
							ref={(el) => {
								stepRefs.current[i] = el;
							}}
							inert={step !== i}
							className={`${slide} ${stateOf(i)}`}
						>
							<div className="mx-auto w-full max-w-[680px]">
								<label htmlFor={q.name} className="block text-balance font-serif text-[34px] leading-[1.08] text-ink sm:text-[52px]">
									{q.prompt}
								</label>
								<div className="mt-9 sm:mt-11">
									{q.kind === "choice" ? (
										<div className="flex flex-col gap-3" role="radiogroup" aria-label={q.prompt}>
											{q.options!.map((o, oi) => {
												const on = value === o;
												return (
													<button
														key={o}
														type="button"
														role="radio"
														aria-checked={on}
														onClick={() => choose(q, o)}
														className={`group flex w-full max-w-[420px] cursor-pointer items-center gap-4 rounded-xl border px-4 py-3.5 text-left font-serif text-[22px] transition-colors duration-100 sm:text-[24px] ${
															on
																? "border-blue-deep bg-blue-deep text-paper"
																: "border-blue-deep/30 bg-blue-deep/5 text-blue-deep hover:border-blue-deep hover:bg-blue-deep/10"
														}`}
													>
														<span
															className={`flex h-7 w-7 flex-none items-center justify-center rounded-md border font-sans text-[13px] font-semibold ${
																on ? "border-paper/60 text-paper" : "border-blue-deep/40"
															}`}
														>
															{String.fromCharCode(65 + oi)}
														</span>
														{o}
													</button>
												);
											})}
										</div>
									) : q.kind === "area" ? (
										<textarea
											id={q.name}
											name={q.name}
											rows={1}
											value={value}
											maxLength={q.max}
											placeholder={q.placeholder}
											onChange={(e) => {
												const el = e.target;
												el.style.height = "auto";
												el.style.height = `${el.scrollHeight}px`;
												setAnswers((a) => ({ ...a, [q.name]: el.value }));
												setError("");
											}}
											onKeyDown={(e) => {
												if (e.key === "Enter" && !e.shiftKey) {
													e.preventDefault();
													next();
												}
											}}
											className={`${inputClass} resize-none text-[24px]! leading-snug! sm:text-[30px]!`}
										/>
									) : (
										<input
											id={q.name}
											name={q.name}
											type={q.kind}
											autoComplete="off"
											maxLength={q.max}
											value={value}
											placeholder={q.placeholder}
											onChange={(e) => {
												setAnswers((a) => ({ ...a, [q.name]: e.target.value }));
												setError("");
											}}
											onKeyDown={(e) => {
												if (e.key === "Enter") {
													e.preventDefault();
													next();
												}
											}}
											className={inputClass}
										/>
									)}
								</div>
								{q.kind !== "choice" && value.length > q.max * 0.75 && (
									<p className="mt-3 text-[14px] text-ink-faint">
										{value.length} / {q.max}
									</p>
								)}
								{errorLine}
								{q.kind !== "choice" && okButton()}
							</div>
						</div>
					);
				})}

				<div
					ref={(el) => {
						stepRefs.current[LAST] = el;
					}}
					inert={step !== LAST}
					className={`${slide} ${stateOf(LAST)}`}
				>
					<div className="mx-auto w-full max-w-[680px]">
						<h2 className="text-balance font-serif text-[40px] leading-[1.05] text-ink sm:text-[64px]">
							That’s it. Ready to send it?
						</h2>
						<button
							type="submit"
							disabled={submitting}
							className="mt-10 w-full cursor-pointer rounded-full border-none bg-ink px-8 py-6 disabled:cursor-default disabled:opacity-70 font-serif text-[22px] text-paper italic transition-colors duration-100 hover:bg-blue-deep sm:w-auto sm:px-16"
						>
							{submitting ? "Sending..." : "Submit application"}
						</button>
						{errorLine}
					</div>
				</div>

				<div
					ref={(el) => {
						stepRefs.current[THANKS] = el;
					}}
					inert={step !== THANKS}
					className={`${slide} ${stateOf(THANKS)}`}
				>
					<div className="mx-auto flex w-full max-w-[680px] flex-col max-lg:items-center max-lg:text-center">
						<h2 className="text-balance font-serif text-[44px] leading-[1.02] text-ink sm:text-[72px]">
							Thank you{answers.name?.trim() ? `, ${answers.name.trim().split(/\s+/)[0]}` : ""}.
						</h2>
						<Button href="/" variant="primary" size="lg" className="mt-10 self-center lg:self-start">
							Back to home
						</Button>
					</div>
				</div>

				<div className={`absolute right-5 bottom-6 z-10 flex overflow-hidden rounded-full text-paper transition-colors duration-500 sm:right-8 ${step === 0 ? "bg-blue-deep max-lg:bg-paper/20" : "bg-blue-deep"}`}>
					<button
						type="button"
						aria-label="Previous question"
						disabled={step === 0 || done}
						onClick={() => goTo(step - 1)}
						className="flex h-12 w-12 cursor-pointer items-center justify-center border-none bg-transparent transition-colors duration-100 hover:bg-paper/15 disabled:cursor-default disabled:opacity-40"
					>
						<svg viewBox="0 0 12 8" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
							<path d="M1 6.5l5-5 5 5" />
						</svg>
					</button>
					<button
						type="button"
						aria-label="Next question"
						disabled={step >= LAST}
						onClick={next}
						className="flex h-12 w-12 cursor-pointer items-center justify-center border-none border-l border-paper/20 bg-transparent transition-colors duration-100 hover:bg-paper/15 disabled:cursor-default disabled:opacity-40"
					>
						<svg viewBox="0 0 12 8" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
							<path d="M1 1.5l5 5 5-5" />
						</svg>
					</button>
				</div>
			</form>
		</section>
	);
}
