// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
	experimental: { appDir: true },
	webpack: (config) => {
		config.resolve.fallback = {
			fs: false,
			path: false,
			os: false,
			process: false,
		}
		return config
	},
}

export default nextConfig
