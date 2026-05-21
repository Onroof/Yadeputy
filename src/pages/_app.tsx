import '../styles/globals.css';
import type { AppType } from 'next/dist/shared/lib/utils';
import React from 'react';
import { initializeStore, StoreProvider } from '../lib/store';
import { withTrpc } from '@client/shared/trpc';
import { currentUserApi, useCurrentUser } from '@client/entities/current-user';

const MyApp: AppType = ({ Component, pageProps }) => {
	const store = initializeStore();
	const setCurrentUser = useCurrentUser((model) => model.setAuthUser);

	currentUserApi.useGetUser({
		refetchOnWindowFocus: false,
		retryOnMount: false,
		retry: 0,
		onSuccess(user) {
			if (!user) return;

			setCurrentUser(user);
		},
	});

	return (
		<StoreProvider store={store}>
			<Component {...pageProps} />
		</StoreProvider>
	);
};

export default withTrpc(MyApp);
