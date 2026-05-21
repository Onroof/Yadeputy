import { TRPCError } from '@trpc/server';
import { setCookie } from 'cookies-next';
import { z } from 'zod';
import { UserKind } from '../../../common/enums';
import { Routes } from '../../../common/routes';
import { createRouter } from '../../router/context';
import { UserKindMapper } from '../common/mappers';
import { AuthSessionBody } from '../common/types';
import {
	assertAuthorized,
	encodePassword,
	signAuthToken,
	signRefreshToken,
	unpackAuthToken,
	verifyPassword,
	verifyRefreshToken,
} from '../common/utils';
import { UserMapper } from '../users/mappers/user.mapper';

export const authRouter = createRouter()
	.query(Routes.Auth.getUser, {
		async resolve({ ctx }) {
			assertAuthorized(ctx);

			const { uid } = unpackAuthToken<AuthSessionBody>(
				ctx.req.cookies.authToken!
			);
			return ctx.prisma.user
				.findFirst({
					where: {
						id: uid,
					},
				})
				.then((user) => {
					if (!user) {
						return undefined;
					}

					return UserMapper.mapToDto(user);
				});
		},
	})
	.mutation(Routes.Auth.signIn, {
		input: z
			.object({
				email: z.string(),
				password: z.string(),
			})
			.or(
				z.object({
					login: z.string(),
					password: z.string(),
				})
			),
		async resolve({ input, ctx }) {
			const { req, res } = ctx;

			if (req.cookies.authToken) {
				throw new TRPCError({
					code: 'FORBIDDEN',
					message: 'Already authorized',
				});
			}

			const where =
				'login' in input
					? { login: input.login }
					: { email: input.email };

			const rawUser = await ctx.prisma.user.findFirst({
				where,
			});

			if (
				!rawUser?.password ||
				!verifyPassword({
					encodedPassword: rawUser.password,
					password: input.password,
				})
			) {
				throw new TRPCError({
					code: 'BAD_REQUEST',
					message: 'Incorrect login or password',
				});
			}

			const user = UserMapper.mapToDto(rawUser);

			const refreshToken = signRefreshToken({
				uid: user.id,
			});
			const authToken = signAuthToken({
				uid: user.id,
				userKind: user.kind,
			});

			try {
				await ctx.prisma.refreshToken.create({
					data: {
						user_id: user.id,
						token: refreshToken,
					},
				});
				setCookie('authToken', authToken, { req, res });
				setCookie('refreshToken', refreshToken, { req, res });

				return user;
			} catch {
				throw new TRPCError({
					code: 'INTERNAL_SERVER_ERROR',
					message: 'Try again later',
				});
			}
		},
	})
	.mutation(Routes.Auth.refreshAuth, {
		async resolve({ ctx }) {
			const { req, res } = ctx;

			if (
				!req.cookies.authToken ||
				!req.cookies.refreshToken ||
				!verifyRefreshToken(req.cookies.refreshToken)
			) {
				setCookie('authToken', '', { req, res, httpOnly: true });
				setCookie('refreshToken', '', { req, res, httpOnly: true });

				throw new TRPCError({
					code: 'FORBIDDEN',
					message: 'Session expired',
				});
			}

			const authBody = unpackAuthToken<AuthSessionBody>(
				req.cookies.authToken
			);

			const existingRefreshToken =
				await ctx.prisma.refreshToken.findFirst({
					where: {
						user_id: authBody.uid,
						token: req.cookies.refreshToken,
					},
				});

			if (!existingRefreshToken) {
				console.log('No such refresh token');
				setCookie('authToken', '', { req, res, httpOnly: true });
				setCookie('refreshToken', '', { req, res, httpOnly: true });
				throw new TRPCError({
					code: 'FORBIDDEN',
					message: 'Session expired',
				});
			}

			const authToken = signAuthToken({
				uid: authBody.uid,
				userKind: authBody.userKind,
			});
			const refreshToken = signRefreshToken({
				uid: authBody.uid,
			});

			await ctx.prisma.refreshToken.delete({
				where: {
					user_id_token: {
						user_id: existingRefreshToken.user_id,
						token: existingRefreshToken.token,
					},
				},
			});
			await ctx.prisma.refreshToken.create({
				data: {
					user_id: authBody.uid,
					token: refreshToken,
				},
			});

			setCookie('authToken', authToken, { req, res, httpOnly: true });
			setCookie('refreshToken', refreshToken, {
				req,
				res,
				httpOnly: true,
			});

			const user = await ctx.prisma.user.findFirst({
				where: { id: authBody.uid },
			});
			return UserMapper.mapToDto(user!);
		},
	})
	.mutation(Routes.Auth.signUp, {
		input: z.object({
			email: z.string().email(),
			password: z.string(),
			kind: z.nativeEnum(UserKind),
		}),
		async resolve({ input, ctx }) {
			const { req, res } = ctx;

			if (req.cookies.authToken) {
				throw new TRPCError({
					code: 'FORBIDDEN',
					message: 'Already authorized',
				});
			}

			const existingUser = await ctx.prisma.user.findFirst({
				where: { email: input.email },
			});

			if (existingUser) {
				throw new TRPCError({
					code: 'CONFLICT',
					message: 'Already exists',
				});
			}

			const user = await ctx.prisma.user.create({
				data: {
					email: input.email,
					kind: UserKindMapper.mapToDbEntity(input.kind),
					password: await encodePassword(input.password),
				},
			});

			const refreshToken = signRefreshToken({
				uid: user.id,
			});

			try {
				await ctx.prisma.refreshToken.create({
					data: {
						token: refreshToken,
						user_id: user.id,
					},
				});

				setCookie(
					'authToken',
					signAuthToken({
						uid: user.id,
						userKind: UserKindMapper.mapToAppEntity(user.kind),
					}),
					{ req, res, httpOnly: true }
				);
				setCookie('refreshToken', refreshToken, {
					req,
					res,
					httpOnly: true,
				});

				return user;
			} catch {
				throw new TRPCError({
					code: 'INTERNAL_SERVER_ERROR',
					message: 'Could not register user',
				});
			}
		},
	})
	.mutation(Routes.Auth.signOut, {
		async resolve({ ctx }) {
			assertAuthorized(ctx);
			const { req, res } = ctx;

			const { uid } = unpackAuthToken(req.cookies.authToken!);

			const tokenExists = await ctx.prisma.refreshToken.findFirst({
				where: {
					user_id: uid,
					token: ctx.req.cookies.refreshToken,
				},
			});

			if (tokenExists) {
				await ctx.prisma.refreshToken.delete({
					where: {
						user_id_token: {
							user_id: uid,
							token: tokenExists.token,
						},
					},
				});
			}

			setCookie('authToken', '', { req, res, httpOnly: true });
			setCookie('refreshToken', '', { req, res, httpOnly: true });
			return {};
		},
	});
