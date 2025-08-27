function getBaseUrl() {
	// Check if running in the browser
	if (typeof window !== 'undefined') {
		return '';
	}
	// Check for Vercel deployment
	if (process.env.VERCEL_URL) {
		return `https://${process.env.VERCEL_URL}`;
	}
	// Fallback for local development
	return 'http://localhost:3000';
}

export function getUrl() {
	return `${getBaseUrl()}/api/trpc`;
}
