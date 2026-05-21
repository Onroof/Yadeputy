import { createSSGHelpers } from '@trpc/react/ssg';
import { GetServerSideProps, NextPage } from 'next';
import React from 'react';
import { transformer } from '../../common/utils';
import { PrismaClient } from '@prisma/client';
import { DefaultLayout } from '@client/shared/layouts/default';
import { Title } from '@ui-kit/title';
import { appRouter } from '@server/router';
import { createContext } from '@server/router/context';
import { ImageWithFallback } from '@ui-kit/image-with-fallback';
import { Comments } from '@client/widgets/comments';
import { useGetCommentsOfDeputy } from '@client/entities/comment/api';
import { deputyApi, DeputyDetails, deputyLib } from '@client/entities/deputy';
import { Rating } from '@client/widgets/rating';
import { Loader } from '@ui-kit/loader';

const DeputiesPage: NextPage<{
	deputyId: string;
}> = (props) => {
	const { deputyId } = props;

	const { deputy, state } = deputyApi.useGetById({ id: deputyId });

	if (!deputy || state.isLoading) {
		return (
			<DefaultLayout prefferedView={DefaultLayout.View.WithSignUpOffer}>
				<section className="flex flex-grow justify-center items-center w-full">
					<Loader />
				</section>
			</DefaultLayout>
		);
	}

	return (
		<DefaultLayout prefferedView={DefaultLayout.View.WithSignUpOffer}>
			<section className="grid grid-cols-1 md:grid-cols-[auto,_1fr] grid-rows-[auto,_1fr] w-full pt-10 gap-y-12 gap-x-16">
				<Title level="2" className="col-span-full">
					{deputy?.name}
				</Title>
				<aside className="md:w-52 md:col-start-1 md:col-end-2 md:block grid-cols-[repeat(2,_auto)] gap-x-10">
					<div className="relative mb-8 w-full h-fit">
						<ImageWithFallback
							layout="responsive"
							width="100%"
							height="100%"
							src={deputyLib.getImageOfDeputy(deputy.id)}
							fallbackSrc={deputyLib.IMAGE_PLACEHOLDER}
							alt={`Изображение депутата ${deputy.name}`}
							className="w-20 h-auto rounded-lg md:w-full"
						/>
					</div>
					<Rating
						target={Rating.Target.Deputy}
						targetId={deputy.id}
					/>
				</aside>
				<article className="md:col-start-2 md:col-end-3 grid gap-6 grid-cols-[repeat(auto-fit,_minmax(min(100%,_400px),_max-content))] h-fit">
					<section className="p-6 rounded-xl bg-ghost">
						<Title level="3" className="mb-3">
							Информация о депутате
						</Title>
						<DeputyDetails deputy={deputy} />
					</section>
					<section className="p-6 rounded-xl bg-ghost">
						<Title level="3" className="mb-3">
							Биография
						</Title>
						<p className="leading-6">{deputy.bio}</p>
					</section>
					<div className="col-span-full mt-8">
						<Comments
							targetId={deputy.id}
							target={Comments.Target.Deputy}
						/>
					</div>
				</article>
			</section>
		</DefaultLayout>
	);
};

export const getServerSideProps: GetServerSideProps = async (ctx) => {
	const prisma = new PrismaClient();
	const id = ctx.params?.id as unknown as string | null;

	if (!id) {
		return {
			redirect: {
				destination: '/404',
				permanent: false,
			},
		};
	}

	const deputy = await prisma?.deputy.findFirst({
		where: { id },
	});

	if (!deputy) {
		return {
			redirect: {
				destination: '/404',
				permanent: false,
			},
		};
	}

	const ssg = createSSGHelpers({
		ctx: await createContext(ctx as never),
		router: appRouter,
		transformer,
	});

	await Promise.all([
		// eslint-disable-next-line @typescript-eslint/ban-ts-comment
		// @ts-ignore
		ssg.prefetchQuery('auth.getUser', {}),
		deputyApi.useGetById.prefetch(ssg, { id }),
		ssg.prefetchQuery('deputy.getMyVote', { deputy_id: id }),
		ssg.prefetchQuery('deputy.getRatingDetails', {
			deputy_id: id,
		}),
		ssg.prefetchQuery('deputy.getRating', { deputy_id: id }),
		useGetCommentsOfDeputy.prefetch(ssg, { deputy_id: id }),
	]);

	return {
		props: {
			deputyId: id,
			trpcState: ssg.dehydrate(),
		},
	};
};

export default DeputiesPage;
