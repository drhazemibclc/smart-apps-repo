import { appRouter, createCallerFactory, createTRPCContext } from '@smart/api';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { createTRPCOptionsProxy } from '@trpc/tanstack-react-query';
import { headers } from 'next/headers';
import { cache } from 'react';

import { createQueryClient } from '@/trpc/query-client';

/**
 * This wraps the `createTRPCContext` helper and provides the required context for the tRPC API when
 * handling a tRPC call from a React Server Component.
 */
const createRscContext = cache(async () => {
	const heads = new Headers(await headers());
	heads.set('x-trpc-source', 'rsc');

	return createTRPCContext({ headers: heads } as Request);
});

const getQueryClient = cache(createQueryClient);

const api = createCallerFactory(appRouter)(createRscContext);

const trpc = createTRPCOptionsProxy({
	ctx: createRscContext,
	queryClient: getQueryClient,
	router: appRouter,
});

function HydrateClient({ children }: Readonly<{ children: React.ReactNode }>) {
	const queryClient = getQueryClient();

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			{children}
		</HydrationBoundary>
	);
}

export { api, trpc, getQueryClient, HydrateClient };
