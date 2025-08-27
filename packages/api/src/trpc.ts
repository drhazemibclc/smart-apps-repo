import { getSession } from '@smart/auth';
import prisma from '@smart/database';
import { experimental_createServerActionHandler } from '@trpc/next/app-dir/server';
import { initTRPC, TRPCError } from '@trpc/server';
import { cookies, headers } from 'next/headers';
import SuperJSON from 'superjson';
import type { Context } from './context';

// Initialize tRPC with the context and transformer
const t = initTRPC.context<Context>().create({
	transformer: SuperJSON,
	sse: {
		maxDurationMs: 1_000 * 60 * 5, // 5 minutes
		ping: { enabled: true, intervalMs: 3_000 },
		client: { reconnectAfterInactivityMs: 5_000 },
	},
});

// A reusable middleware for logging procedure execution time
const timingMiddleware = t.middleware(async ({ next, path }) => {
	const start = Date.now();
	const result = await next();
	const end = Date.now();
	console.log(`[tRPC] ${path} took ${end - start}ms to execute`);
	return result;
});

// Create a reusable procedure that is available to everyone
export const publicProcedure = t.procedure.use(timingMiddleware);

// Create a reusable procedure that verifies user authentication
export const protectedProcedure = publicProcedure.use(({ ctx, next }) => {
	if (!ctx.session?.user) {
		throw new TRPCError({
			code: 'UNAUTHORIZED',
		});
	}
	return next({
		ctx: {
			session: {
				...ctx.session,
				user: ctx.session.user,
			},
		},
	});
});

// Create a reusable procedure that is only available to sellers
export const sellerProcedure = protectedProcedure.use(({ ctx, next }) => {
	if (ctx.session.user.role === 'user')
		throw new TRPCError({
			code: 'FORBIDDEN',
			message: 'Seller access required',
		});
	return next();
});

// Create a reusable procedure that is only available to admins
export const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
	if (ctx.session.user.role !== 'admin')
		throw new TRPCError({
			code: 'FORBIDDEN',
			message: 'Admin access required',
		});
	return next();
});

// Export the router and caller factory, consolidated into single exports
export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;

export const createAction = experimental_createServerActionHandler(t, {
	async createContext() {
		const req = new Request(''); // dummy req if needed for compatibility

		// Fix: Await the headers() and cookies() functions
		const hdrs = await headers();
		const ckies = await cookies();

		const session = await getSession();

		return {
			db: prisma,
			prisma,
			session,
			user: session?.user ?? null,
			req,
			headers: hdrs,
			cookies: ckies,
		};
	},
});
