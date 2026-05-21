import { useCurrentUser } from '@client/entities/current-user';

import { Head } from '@client/widgets/head';
import { Header } from '@client/widgets/header';
import { PREFFERED_VIEW_HEADER_VIEW_MAP } from './constants';
import { View } from './enums';
import { Props } from './types';

export function DefaultLayout(props: Props) {
	const { prefferedView, children, mainClassName, meta } = props;
	const user = useCurrentUser((state) => state.user);

	const headerView =
		(user && Header.View.LoggedIn) ||
		PREFFERED_VIEW_HEADER_VIEW_MAP.get(prefferedView) ||
		Header.View.SignUp;

	return (
		<>
			<Head meta={meta} />
			<Header view={headerView} />
			<main
				className={
					'container min-h-[90vh] flex flex-col items-start pb-12 ' +
					mainClassName
				}
			>
				{children}
			</main>
		</>
	);
}

DefaultLayout.View = View;
