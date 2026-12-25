import type { NextConfig } from "next";
import { basePath } from "./lib/base-path";

const devInternalIp = process.env.DEV_INTERNAL_IP?.trim();

const nextConfig: NextConfig = {
	output: 'export',
	basePath,
	allowedDevOrigins: [
		"*.loca.lt",
		"*.trycloudflare.com",
		"*.ngrok-free.app",
		...(devInternalIp ? [devInternalIp] : []),
	],
	devIndicators: false,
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
