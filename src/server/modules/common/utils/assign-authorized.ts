import {TRPCError} from '@trpc/server';
import {Context} from '../../../router/context';
import {verifyAuthToken} from './jwt';

export function assertAuthorized(ctx: Context) {
	const {req: {cookies}} = ctx;

	if (!cookies.authToken) {
		throw new TRPCError({
			code: 'UNAUTHORIZED',
			message: 'User is not authorized'
		});
	}

	if (!verifyAuthToken(cookies.authToken)) {
		throw new TRPCError({
			code: 'PRECONDITION_FAILED',
			message: 'Session expired'
		});
	}
}
