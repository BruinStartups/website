import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
	variable: "--font-source-serif",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Bruin Startups",
	description:
		"An exclusive community for UCLA's most driven founders, startups, and organizations.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`${inter.variable} ${sourceSerif.variable} antialiased`}
		>
			<body className="min-h-screen bg-paper font-sans text-ink">
				<Header />
				{children}
				<Footer />
			</body>
		</html>
	);
}
