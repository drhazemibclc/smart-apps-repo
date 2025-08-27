import { getSession, type Session } from '@smart/auth';
import type DbType from '@smart/database';
import { db } from '@smart/database';
import type { ReadonlyRequestCookies } from './global';

export interface CreateContextOptions {
	headers?: Headers;
	cookies?: ReadonlyRequestCookies;
	session?: Awaited<ReturnType<typeof getSession>> | null;
}

export interface Context extends CreateContextOptions {
	db: typeof DbType;
	session: Awaited<ReturnType<typeof getSession>> | null;
	req: Request | null;
	user: Awaited<Session>['user'] | null;
}

export const createContext = async ({
	req,
	opts = {},
}: {
	req?: Request;
	opts?: CreateContextOptions;
} = {}): Promise<Context> => {
	const session =
		opts.session !== undefined ? opts.session : await getSession();

	// Fix: Use nullish coalescing to ensure 'user' is null, not undefined.
	const user = session?.user ?? null;

	return {
		db,
		user,
		session,
		req: req ?? null,
		...opts,
	};
};
