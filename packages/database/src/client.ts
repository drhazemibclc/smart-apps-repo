// prisma/client.ts

import { withAccelerate } from '@prisma/extension-accelerate';
import { backOff, type IBackOffOptions } from 'exponential-backoff';
import { Prisma, PrismaClient } from '../generated/prisma';

type PrismaError = { code?: string };

// Retry transactions (P2034) using the wrapped client instance
function withRetryTransactions(options?: Partial<IBackOffOptions>) {
	return Prisma.defineExtension((client) =>
		client.$extends({
			client: {
				$transaction: (...args: Parameters<PrismaClient['$transaction']>) =>
					backOff(() => (client as PrismaClient).$transaction(...args), {
						retry: (e: PrismaError) => e.code === 'P2034',
						...options,
					}),
			} as {
				$transaction: PrismaClient['$transaction'];
			},
		})
	);
}

function createClient() {
	const base = new PrismaClient({
		transactionOptions: {
			isolationLevel: 'ReadCommitted',
			timeout: 10_000,
			maxWait: 10_000,
		},
		errorFormat: 'pretty',
		log:
			process.env.NODE_ENV === 'development'
				? ['query', 'warn', 'error']
				: ['error'],
	});
	// Apply extensions in order; last wins on conflicts
	// Docs show chaining $extends(withAccelerate()) ([Accelerate getting started](https://www.prisma.io/docs/accelerate/getting-started#24-extend-your-prisma-client-instance-with-the-accelerate-extension))
	return base
		.$extends(withAccelerate())
		.$extends(withRetryTransactions({ jitter: 'full', numOfAttempts: 5 }));
}

type PrismaExtended = ReturnType<typeof createClient>;

const globalForPrisma = globalThis as unknown as {
	prisma?: PrismaExtended;
};

export const prisma: PrismaExtended = globalForPrisma.prisma ?? createClient();
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;

