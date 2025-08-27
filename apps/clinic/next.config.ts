import '@smart/validators/env';

import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig = {
	images: {
		dangerouslyAllowSVG: true,
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'academy-public.coinmarketcap.com',
			},
			{
				protocol: 'https',
				hostname: 'coin-images.coingecko.com',
			},
			{
				protocol: 'https',
				hostname: 'placehold.co',
			},
		],
		unoptimized: true,
	},

	turbopack: {
		root: path.resolve(__dirname),

		// Loader rules for custom assets
		rules: {
			'*.svg': {
				loaders: [
					{
						loader: '@svgr/webpack',
						options: { icon: true }, // render SVG as React component
					},
				],
				as: '*.js', // Turbopack expects JS output
			},
			'*.yaml': {
				loaders: ['yaml-loader'],
				as: '*.js',
			},
			'*.mdx': {
				loaders: ['@mdx-js/loader'],
				as: '*.js',
			},
		},

		// Aliases for imports
		resolveAlias: {
			'@components': path.resolve(__dirname, 'src/components'),
			'@lib': path.resolve(__dirname, 'src/lib'),
			underscore: 'lodash', // example: replace underscore with lodash
		},

		// Resolve extensions in imports
		resolveExtensions: [
			'.tsx',
			'.ts',
			'.jsx',
			'.js',
			'.mjs',
			'.json',
			'.mdx', // if using MDX
		],
	},
	typescript: { ignoreBuildErrors: true },
	eslint: { ignoreDuringBuilds: true },

	transpilePackages: [
		'@smart/api',
		'@smart/auth',
		'@smart/db',
		'@smart/email',
		'@smart/ui',
		'@smart/uploader',
		'@smart/validators',
	],
	reactStrictMode: true,
	webpack: (config) => {
		// This is only intended to pass CI and should be skiped in your app
		if (config.name === 'server')
			config.optimization.concatenateModules = false;

		return config;
	},
} satisfies NextConfig;

export default nextConfig;
