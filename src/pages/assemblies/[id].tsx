import { assemblyApi, assemblyLib } from '@client/entities/assembly';
import { FractionList } from '@client/entities/fraction';
import { DEFAULT_PAGE_QUERY_API_OPTIONS } from '@client/shared/api-options';
import { DefaultLayout } from '@client/shared/layouts/default';
import { AssemblyFractionDistribution } from '@client/widgets/assembly-fraction-distribution';
import { PrismaClient } from '@prisma/client';
import { appRouter } from '@server/router';
import { createContext } from '@server/router/context';
import { AssemblyDTO } from '@shared/dtos';
import { transformer } from '@shared/utils';
import { createSSGHelpers } from '@trpc/react/ssg';
import { ImageWithFallback } from '@ui-kit/image-with-fallback';
import { Loader } from '@ui-kit/loader';
import { Title } from '@ui-kit/title';
import { GetServerSideProps, NextPage } from 'next';
import { useRouter } from 'next/router';
import React from 'react';
import { DeputyCard } from '@client/entities/deputy';
import { Rating } from '@client/widgets/rating';

const AssemblyPage: NextPage<{
	assembly: AssemblyDTO;
}> = (props) => {
	const { assembly } = props;

	const { fractions } = assemblyApi.useGetPresentedFractions(
		{ assembly_id: assembly.id },
		DEFAULT_PAGE_QUERY_API_OPTIONS
	);

	const { deputies } = assemblyApi.useGetDeputies(
		{ assembly_id: assembly.id },
		DEFAULT_PAGE_QUERY_API_OPTIONS
	);

	return (
		<DefaultLayout prefferedView={DefaultLayout.View.WithSignUpOffer}>
			<section className="grid grid-cols-1 md:grid-cols-[auto,_1fr] grid-rows-[repeat(3,_auto)] min-h-[80vh] w-full pt-10 gap-y-12 gap-x-16">
				<Title level="2" className="col-span-full">
					{assembly.name}
				</Title>
				<aside className="gap-x-10 md:block md:col-start-1 md:col-end-2 md:w-52">
					<div className="relative mb-8 w-full h-fit">
						<ImageWithFallback
							src={assemblyLib.getImageOfAssembly(assembly.id)}
							className="object-cover object-center w-full rounded-lg max-h-[250px]"
							layout="responsive"
							width="100%"
							height="100%"
							fallbackSrc={assemblyLib.IMAGE_PLACEHODER}
							alt={`Фото здания ${assembly.name}`}
						/>
					</div>
					<Rating
						target={Rating.Target.Assembly}
						targetId={assembly.id}
					/>
				</aside>
				<article className="flex flex-col gap-6 h-full md:col-start-2 md:col-end-3">
					<section className="p-6 h-full rounded-xl bg-ghost">
						<Title level="3" className="mb-3">
							Информация о зак. собрании
						</Title>
						<div className="flex gap-x-3 mb-2">
							<p className="font-semibold text-primary">
								Состав:{' '}
							</p>
							<p>{deputies?.length} Депутатов</p>
						</div>
						{fractions && (
							<div className="mb-4">
								<FractionList fractions={fractions} />
							</div>
						)}
						<AssemblyFractionDistribution
							assemblyId={assembly.id}
						/>
					</section>
				</article>
				<Deputies
					assemblyId={assembly.id}
					className="col-span-full row-span-3 mt-8"
				/>
			</section>
		</DefaultLayout>
	);
};

const Deputies: React.FC<{
	assemblyId: string;
	className?: string;
}> = ({ assemblyId, className }) => {
	const { deputies, isLoading } = assemblyApi.useGetDeputies(
		{ assembly_id: assemblyId },
		DEFAULT_PAGE_QUERY_API_OPTIONS
	);
	const router = useRouter();

	if (isLoading) {
		return (
			<section
				className={[
					'flex w-full justify-center items-center',
					className,
				].join(' ')}
			>
				<Loader />
			</section>
		);
	}

	return (
		<section className={['w-full', className].join(' ')}>
			<header className="mb-8">
				<Title level="2">Депутаты</Title>
			</header>
			<main className="grid grid-cols-[repeat(auto-fill,_minmax(min(400px,_86vw),_1fr))] gap-x-12 gap-y-10">
				{deputies?.map((deputy) => (
					<DeputyCard
						key={deputy.id}
						deputy={deputy}
						onClick={() => router.push(`/deputies/${deputy.id}`)}
					/>
				))}
			</main>
		</section>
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

	const assembly = await prisma?.assembly.findFirst({
		where: { id },
		include: {
			deputies: true,
		},
	});

	if (!assembly) {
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

	const assemblyQueries = [
		'assembly.getRatingDetails',
		'assembly.getRating',
		'assembly.getComments',
		'assembly.getDistribution',
		'assembly.getFractions',
	] as const;

	const params = {
		assembly_id: assembly.id,
	};

	await Promise.all([
		// eslint-disable-next-line @typescript-eslint/ban-ts-comment
		// @ts-ignore
		ssg.prefetchQuery('auth.getUser', {}),
		assemblyApi.useGetCurrentUserRate.prefetch(ssg, params),
		...assemblyQueries.map((name) =>
			ssg.prefetchQuery(name, { assembly_id: assembly.id })
		),
	]);

	return {
		props: {
			assembly,
			trpcState: ssg.dehydrate(),
		},
	};
};

export default AssemblyPage;
