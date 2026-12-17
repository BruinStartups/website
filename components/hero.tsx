"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PlaceholderImage } from "./placeholder-image";
import { Photo } from "./photo";

const MAX_PARALLAX = 50;
const MAX_ZOOM = 0.08;

export function Hero({
	photoLabel,
	photo,
	image,
	heading,
	headingClassName = "text-[42px] leading-[1.06] sm:text-[66px] sm:leading-[1.03] lg:text-[88px] lg:leading-[1.0]",
}: {
	photoLabel?: string;
	photo?: { keywords: string; lock: number; alt: string; credit: string };
	image?: { src: string; alt: string };
	heading: React.ReactNode;
	headingClassName?: string;
}) {
	const [offset, setOffset] = useState(0);
	const [zoom, setZoom] = useState(0);

	useEffect(() => {
		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		if (reduceMotion) return;

		function onScroll() {
			const y = Math.max(0, window.scrollY);
			setOffset(Math.max(-MAX_PARALLAX, Math.min(MAX_PARALLAX, y * 0.15)));
			setZoom(Math.min(MAX_ZOOM, y * 0.0002));
		}
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<section className="relative">
			{image ? (
				<div className="relative aspect-[3/4] overflow-hidden bg-panel sm:aspect-[16/10] lg:aspect-[16/8.1]">
					<div
						className="absolute -inset-x-0 -top-[15%] -bottom-[15%]"
						style={{
							transform: `translate3d(0, ${offset}px, 0) scale(${1 + zoom})`,
						}}
					>
						<Image
							src={image.src}
							alt={image.alt}
							fill
							priority
							sizes="100vw"
							className="object-cover"
						/>
					</div>
				</div>
			) : photo ? (
				<Photo
					keywords={photo.keywords}
					lock={photo.lock}
					alt={photo.alt}
					className="aspect-[3/4] sm:aspect-[16/10] lg:aspect-[16/8.1]"
				/>
			) : (
				<PlaceholderImage
					label={photoLabel ?? ""}
					className="aspect-[3/4] sm:aspect-[16/10] lg:aspect-[16/8.1]"
				/>
			)}
			<div
				className="absolute inset-x-0 top-0 h-36 sm:h-44"
				style={{
					backgroundImage:
						"linear-gradient(180deg, color-mix(in oklch, var(--dark) 75%, transparent) 0%, color-mix(in oklch, var(--dark) 28%, transparent) 55%, transparent 100%)",
				}}
			/>
			<div
				className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center sm:px-10"
				style={{
					backgroundImage:
						"linear-gradient(180deg, color-mix(in oklch, var(--dark) 42%, transparent) 0%, color-mix(in oklch, var(--dark) 52%, transparent) 50%, color-mix(in oklch, var(--dark) 42%, transparent) 100%)",
				}}
			>
				<div className="mx-auto flex w-full max-w-[1280px] flex-col items-center">
					<h1
						className={`animate-fade-in-up mx-auto max-w-[1050px] text-pretty font-display font-medium tracking-tight text-paper ${headingClassName}`}
					>
						{heading}
					</h1>
				</div>
			</div>
			{photo && (
				<div className="absolute right-3 bottom-2 text-[10px] text-paper/60">
					Photo: {photo.credit} / Flickr
				</div>
			)}
		</section>
	);
}
