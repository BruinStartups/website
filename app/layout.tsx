import type { Metadata, Viewport } from "next";
import { Archivo, Source_Serif_4 } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { OverscrollColor } from "@/components/overscroll-color";
import "./globals.css";

const archivo = Archivo({
	variable: "--font-archivo",
	subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
	variable: "--font-source-serif",
	subsets: ["latin"],
	style: ["normal", "italic"],
});

export const metadata: Metadata = {
	title: "Bruin Startups",
	description:
		"UCLA's cohort-based accelerator for student founders: mentorship, workshops, a demo day, and a small SAFE to help you keep building.",
};

export const viewport: Viewport = {
	themeColor: "#11458b",
	viewportFit: "cover",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			data-scroll-behavior="smooth"
			className={`${archivo.variable} ${sourceSerif.variable} antialiased`}
		>
			<body className="min-h-screen bg-blue-deep pt-[env(safe-area-inset-top)] font-sans text-ink">
				<div
					aria-hidden="true"
					className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[max(env(safe-area-inset-top),4px)] bg-blue-deep"
				/>
				<OverscrollColor />
				<div className="min-h-screen bg-cream">
					<Header />
					{children}
					<Footer />
				</div>
			</body>
		</html>
	);
}
