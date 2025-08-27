import { db } from '@repo/db';
import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';

export const auth = betterAuth({
	database: prismaAdapter(db, {
		provider: 'postgresql',
	}),
	socialProviders: {
		google: {
			clientId: String(process.env.GOOGLE_CLIENT_ID) || '',
			clientSecret: String(process.env.GOOGLE_CLIENT_SECRET) || '',
		},
		github: {
			clientId: String(process.env.GITHUB_CLIENT_ID) || '',
			clientSecret: String(process.env.GITHUB_CLIENT_SECRET) || '',
		},
	},
	emailAndPassword: {
		enabled: true,
	},
});

export type ErrorCode = keyof typeof auth.$ERROR_CODES | 'UNKNOWN';
