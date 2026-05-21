import { DeputyDTO } from '@shared/dtos';
import { DeputyCommentDTO } from '@shared/dtos/comment';
import { z } from 'zod';
import { Routes } from '../../../common/routes';
import { createRouter } from '../../router/context';
import { AssembliesMapper } from '../common/mappers/assemblies.mapper';
import { assertAuthorized, unpackAuthToken } from '../common/utils';
import { DeputiesMapper } from './mappers';
import { DeputyCommentsMapper } from './mappers/comments';

export const deputiesRouter = createRouter()
	.query(Routes.Deputy.getById, {
		input: z.object({
			id: z.string(),
		}),
		resolve({ input, ctx }) {
			const deputyId = input.id;
			return ctx.prisma.deputy
				.findFirst({
					where: {
						id: deputyId,
					},
					include: {
						region: true,
						constituency: true,
						assembly: true,
						fraction: true,
						user_ratings: true,
					},
				})
				.then((deputy) => {
					if (!deputy) {
						return undefined;
					}

					return DeputiesMapper.mapToDTO({
						deputy,
						constituency: deputy.constituency,
						assembly: deputy.assembly,
						fraction: deputy.fraction,
						rating_list: deputy.user_ratings,
					});
				});
		},
	})
	.query(Routes.Deputy.getOfAssembly, {
		input: z.object({
			assemblyId: z.string(),
		}),
		async resolve({ input, ctx }): Promise<DeputyDTO[]> {
			const assemblyId = input.assemblyId;
			const deputies = await ctx.prisma.deputy.findMany({
				where: {
					assembly_id: assemblyId,
				},
				include: {
					region: true,
					constituency: true,
					fraction: true,
					assembly: true,
					user_ratings: true,
				},
			});
			return deputies.map((deputy) =>
				DeputiesMapper.mapToDTO({
					deputy,
					constituency: deputy.constituency,
					assembly: deputy.assembly,
					fraction: deputy.fraction,
					rating_list: deputy.user_ratings,
				})
			);
		},
	})
	.query(Routes.Deputy.find, {
		input: z.string(),
		async resolve({ input, ctx }) {
			const SEARCH_LIMIT = 60;

			const deputies = await ctx.prisma.deputy
				.findMany({
					take: SEARCH_LIMIT,
					where: {
						OR: [
							{
								name: {
									contains: input,
									mode: 'insensitive',
								},
							},
							{
								region: {
									name: {
										contains: input,
										mode: 'insensitive',
									},
								},
							},
							{
								assembly: {
									name: {
										contains: input,
										mode: 'insensitive',
									},
								},
							},
							{
								constituency: {
									number: {
										contains: input,
										mode: 'insensitive',
									},
								},
							},
							{
								fraction: {
									name: {
										contains: input,
										mode: 'insensitive',
									},
								},
							},
						],
					},
					include: {
						region: true,
						constituency: true,
						assembly: true,
						fraction: true,
						user_ratings: true,
					},
				})
				.then((deputies) => {
					return deputies.map((deputy) =>
						DeputiesMapper.mapToDTO({
							deputy,
							constituency: deputy.constituency,
							assembly: deputy.assembly,
							fraction: deputy.fraction,
							rating_list: deputy.user_ratings,
						})
					);
				});

			const assemblies = await ctx.prisma.assembly
				.findMany({
					take: SEARCH_LIMIT,
					where: {
						OR: [
							{
								name: {
									contains: input,
									mode: 'insensitive',
								},
							},
							{
								deputies: {
									some: {
										OR: [
											{
												fraction: {
													name: {
														contains: input,
														mode: 'insensitive',
													},
												},
											},
											{
												name: {
													contains: input,
													mode: 'insensitive',
												},
											},
										],
									},
								},
							},
						],
					},
					select: {
						id: true,
						name: true,
						link: true,
						news_link: true,
						laws_link: true,
						user_ratings: { select: { value: true } },
						deputies: {
							select: {
								fraction_id: true,
							},
						},
						_count: { select: { deputies: true } },
					},
				})
				.then((assemblies) => {
					return assemblies.map((assembly) =>
						AssembliesMapper.mapToDto(
							assembly,
							assembly._count.deputies,
							Array.from(
								new Set(
									assembly.deputies.map(
										(deputy) => deputy.fraction_id
									)
								)
							).length,
							Number(
								(
									assembly.user_ratings.reduce(
										(sum, { value }) => sum + value,
										0
									) / assembly.user_ratings.length
								).toFixed(1)
							)
						)
					);
				});

			return {
				assemblies,
				deputies,
			};
		},
	})

	.query('getMyVote', {
		input: z.object({
			deputy_id: z.string(),
		}),
		async resolve({ input: { deputy_id }, ctx }) {
			try {
				assertAuthorized(ctx);

				const { uid } = unpackAuthToken(ctx.req.cookies.authToken!);

				const result = await ctx.prisma.userDeputyRating.findFirst({
					where: {
						user_id: uid,
						deputy_id,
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
			deputy_id: z.string(),
		}),
		resolve({ input: { deputy_id }, ctx }) {
			return ctx.prisma.userDeputyRating
				.aggregate({
					where: {
						deputy_id,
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
			deputy_id: z.string(),
		}),
		async resolve({ input: { deputy_id }, ctx }) {
			const userRatings = await ctx.prisma.userDeputyRating.groupBy({
				where: {
					deputy_id,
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
			deputy_id: z.string(),
		}),
		async resolve({ input: { deputy_id, value }, ctx }) {
			assertAuthorized(ctx);

			const { uid } = unpackAuthToken(ctx.req.cookies.authToken!);

			const existingRating = await ctx.prisma.userDeputyRating.findFirst({
				where: {
					user_id: uid,
					deputy_id,
				},
			});

			if (existingRating) {
				await ctx.prisma.userDeputyRating.update({
					where: {
						user_id_deputy_id: {
							user_id: uid,
							deputy_id,
						},
					},
					data: {
						value,
					},
				});
				return {};
			}

			await ctx.prisma.userDeputyRating.create({
				data: {
					user_id: uid,
					deputy_id,
					value,
				},
			});

			return {};
		},
	})
	.mutation('leaveComment', {
		input: z.object({
			message: z.string(),
			deputy_id: z.string(),
		}),
		async resolve({ input: { message, deputy_id }, ctx }) {
			assertAuthorized(ctx);
			const { uid } = unpackAuthToken(ctx.req.cookies.authToken!);

			await ctx.prisma.comment.create({
				data: {
					author_id: uid,
					deputy_id,
					message,
				},
			});
			return {};
		},
	})
	.query('getComments', {
		input: z.object({
			deputy_id: z.string(),
		}),
		async resolve({
			input: { deputy_id },
			ctx,
		}): Promise<DeputyCommentDTO[]> {
			const rawComments = await ctx.prisma.comment.findMany({
				orderBy: [
					{
						created_at: 'desc',
					},
				],
				where: {
					deputy_id,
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
				DeputyCommentsMapper.mapToDTO({
					comment,
					deputy_id,
					replies: comment.replies,
					author_name: comment.author.login || comment.author.email,
				})
			);
		},
	});
