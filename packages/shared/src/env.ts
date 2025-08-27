import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const env = createEnv({
	client: {
		// NEXT_PUBLIC_CLIENT_VAR: z.string(),
		NEXT_PUBLIC_SIGN_UP_URL: z.string(),
		NEXT_PUBLIC_SIGN_IN_URL: z.string(),
	},
	server: {},

	runtimeEnv: {
		// client
		NEXT_PUBLIC_SIGN_UP_URL: process.env.NEXT_PUBLIC_SIGN_UP_URL,
		NEXT_PUBLIC_SIGN_IN_URL: process.env.NEXT_PUBLIC_SIGN_IN_URL,
	},
	skipValidation: !!process.env.SKIP_ENV_VALIDATION,
	emptyStringAsUndefined: true,
});
