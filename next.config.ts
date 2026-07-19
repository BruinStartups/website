import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	output: 'export',
	basePath: '/website',
	images: {
		unoptimized: true,
		remotePatterns: [
			{
				protocol: "https",
				hostname: "loremflickr.com",
				port: "",
				pathname: "/**",
			},
		],
	},
};

export default nextConfig;
