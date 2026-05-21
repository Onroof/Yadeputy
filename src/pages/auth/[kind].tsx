import { DefaultLayout } from '@client/shared/layouts/default';
import { assertAuthorized } from '@server/modules/common/utils';
import { Title } from '@ui-kit/title';
import { GetServerSideProps, NextPage } from 'next';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React from 'react';
import {
	PAGE_VIEW_LAYOUT_PREFFERED_VIEW_MAP,
	PAGE_VIEW_REPRESENTATION_MAP,
	PAGE_VIEW_TITLE_MAP,
} from './_constants';
import { PageView } from './_types';

const AuthPage: NextPage = () => {
	const router = useRouter();

	const { kind } = router.query as { kind: PageView };

	const View = PAGE_VIEW_REPRESENTATION_MAP.get(kind);
	const title = PAGE_VIEW_TITLE_MAP.get(kind);
	const layoutPrefferedView = PAGE_VIEW_LAYOUT_PREFFERED_VIEW_MAP.get(kind);

	return (
		<DefaultLayout prefferedView={layoutPrefferedView}>
			<article className="grid grid-cols-1 items-center lg:grid-cols-2 min-h-[90vh]">
				<section>
					<Title className="mb-10 col-[1/2]" level="1">
						{title}
					</Title>

					<View />
				</section>
				<Image
					className="col-span-2 align-center row-full"
					src="/assets/images/hero.svg"
					width="700px"
					height="700px"
					alt="Депутат, разбирающий бумаги"
				/>
			</article>
		</DefaultLayout>
	);
};

export const getServerSideProps: GetServerSideProps = async (ctx) => {
	try {
		assertAuthorized(ctx as any);

		return {
			redirect: {
				destination: '/',
				permanent: false,
			},
		};
	} catch {
		const paths = [PageView.SignIn, PageView.SignUp];
		const kind = ctx.params?.kind as PageView;

		if (paths.includes(kind)) {
			return {
				props: { kind },
			};
		}

		return {
			redirect: {
				destination: '/',
				permanent: false,
			},
		};
	}
};
export default AuthPage;
