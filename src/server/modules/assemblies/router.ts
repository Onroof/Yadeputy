import { Fraction } from '@prisma/client';
import { z } from 'zod';
import { createRouter } from '../../router/context';
import { AssembliesMapper } from '../common/mappers/assemblies.mapper';
import { assertAuthorized, unpackAuthToken } from '../common/utils';
import { AssemblyCommentsMapper } from './mappers';

export const assemblyRouter = createRouter()
	.query('getById', {
		input: z.object({
			id: z.string(),
			returnDeputies: z.boolean().nullish(),
		}),
		resolve({ input, ctx }) {
			return ctx.prisma.assembly
				.findFirst({
					where: {
						id: input.id,
					},
					include: {
						deputies: true,
						user_ratings: true,
					},
				})
				.then((assembly) => {
					if (!assembly) {
						return undefined;
					}

					const fractions_amount = Array.from(
						new Set(
							assembly.deputies.map(
								(deputy) => deputy.assembly_id
							)
						)
					).length;

					const rating =
						assembly.user_ratings
							.map((rating) => rating.value)
							.reduce(
								(acc, user_rating) => acc + user_rating,
								0
							) / assembly.user_ratings.length;

					return AssembliesMapper.mapToDto(
						assembly,
						assembly.deputies.length,
						fractions_amount,
						rating
					);
				});
		},
	})
	.query('getMyVote', {
		input: z.object({
			assembly_id: z.string(),
		}),
		async resolve({ input: { assembly_id }, ctx }) {
			try {
				assertAuthorized(ctx);

				const { uid } = unpackAuthToken(ctx.req.cookies.authToken!);

				const result = await ctx.prisma.userAssemblyRating.findFirst({
					where: {
						user_id: uid,
						assembly_id,
					},
				});

				return result?.value;
			} catch {
				return 0;
			}
		},
	})
	.query('getRating', {
		input: z.object({
			assembly_id: z.string(),
		}),
		resolve({ input: { assembly_id }, ctx }) {
			return ctx.prisma.userAssemblyRating
				.aggregate({
					where: {
						assembly_id,
					},
					_avg: {
						value: true,
					},
				})
				.then((res) => res && res._avg.value?.toFixed(1));
		},
	})
	.query('getRatingDetails', {
		input: z.object({
			assembly_id: z.string(),
		}),
		async resolve({ input: { assembly_id }, ctx }) {
			const userRatings = await ctx.prisma.userAssemblyRating.groupBy({
				where: {
					assembly_id,
				},
				by: ['value'],
				_count: {
					value: true,
				},
			});

			const ratings = userRatings?.reduce((acc, result) => {
				acc[result.value] = result._count.value;
				return acc;
			}, {} as Record<string, number>);

			return ratings;
		},
	})
	.mutation('vote', {
		input: z.object({
			value: z.number(),
			assembly_id: z.string(),
		}),
		async resolve({ input: { assembly_id, value }, ctx }) {
			assertAuthorized(ctx);

			const { uid } = unpackAuthToken(ctx.req.cookies.authToken!);

			const existingRating =
				await ctx.prisma.userAssemblyRating.findFirst({
					where: {
						user_id: uid,
						assembly_id,
					},
				});

			if (existingRating) {
				await ctx.prisma.userAssemblyRating.update({
					where: {
						user_id_assembly_id: {
							user_id: uid,
							assembly_id,
						},
					},
					data: {
						value,
					},
				});
				return {};
			}

			await ctx.prisma.userAssemblyRating.create({
				data: {
					user_id: uid,
					assembly_id,
					value,
				},
			});

			return {};
		},
	})
	.mutation('leaveComment', {
		input: z.object({
			message: z.string(),
			assembly_id: z.string(),
		}),
		async resolve({ input: { message, assembly_id }, ctx }) {
			assertAuthorized(ctx);
			const { uid } = unpackAuthToken(ctx.req.cookies.authToken!);

			await ctx.prisma.comment.create({
				data: {
					author_id: uid,
					assembly_id,
					message,
				},
			});
			return {};
		},
	})
	.query('getFractions', {
		input: z.object({
			assembly_id: z.string(),
		}),
		resolve({ ctx, input }) {
			return ctx.prisma.deputy
				.findMany({
					where: {
						assembly_id: input.assembly_id,
					},
					select: {
						fraction: {
							select: {
								name: true,
								id: true,
							},
						},
					},
					distinct: 'fraction_id',
				})
				.then((fractionsList) =>
					fractionsList
						?.map(({ fraction }) => fraction)
						.filter((fraction): fraction is Fraction => !!fraction)
				);
		},
	})
	.query('getDistribution', {
		input: z.object({
			assembly_id: z.string(),
		}),
		async resolve({ ctx, input }) {
			const deputies = await ctx.prisma.deputy.findMany({
				where: {
					assembly_id: input.assembly_id,
				},
				select: {
					fraction: {
						select: {
							id: true,
						},
					},
				},
			});

			return deputies.reduce((acc, deputy) => {
				if (!deputy.fraction?.id || !(deputy.fraction.id in acc)) {
					acc[deputy.fraction!.id] = 0;
				}

				acc[deputy.fraction!.id] += 1;

				return acc;
			}, {} as Record<string, number>);
		},
	})
	.query('getComments', {
		input: z.object({
			assembly_id: z.string(),
		}),
		async resolve({ input: { assembly_id }, ctx }) {
			const rawComments = await ctx.prisma.comment.findMany({
				orderBy: [
					{
						created_at: 'desc',
					},
				],
				where: {
					assembly_id,
				},
				include: {
					author: {
						select: {
							login: true,
							email: true,
						},
					},
					replies: true,
				},
			});

			return rawComments.map((comment) =>
				AssemblyCommentsMapper.mapToDTO({
					comment,
					assembly_id,
					replies: comment.replies,
					author_name: comment.author.login || comment.author.email,
				})
			);
		},
	});
