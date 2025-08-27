import { categories } from '@smart/db/schema';
import { createCategorySchema } from '@smart/validators/category';
import type { TRPCRouterRecord } from '@trpc/server';

import { sellerProcedure } from '../../trpc';

export const sellerCategoryRouter = {
	all: sellerProcedure.query(async ({ ctx }) => {
		return ctx.db
			.select({ id: categories.id, name: categories.name })
			.from(categories);
	}),

	create: sellerProcedure
		.input(createCategorySchema)
		.mutation(async ({ ctx, input }) => {
			await ctx.db.insert(categories).values(input);
		}),
} satisfies TRPCRouterRecord;
