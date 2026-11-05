import type { Metadata } from "next";
import { Public_Sans, Libre_Caslon_Text } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

const publicSans = Public_Sans({
	variable: "--font-public-sans",
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
});

const libreCaslonText = Libre_Caslon_Text({
	variable: "--font-libre-caslon",
	subsets: ["latin"],
	weight: ["400", "700"],
});

export const metadata: Metadata = {
	title: "Bruin Startups",
	description:
		"The network connecting every UCLA student, founder, organization, and startup.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`${publicSans.variable} ${libreCaslonText.variable} antialiased`}
		>
			<body className="min-h-screen bg-bg font-sans text-ink">
				<Header />
				{children}
				<Footer />
			</body>
		</html>
	);
}
