import { create, StoreApi, UseBoundStore } from 'zustand';
import React, { createContext, useContext } from 'react';
import { createAuthStoreSlice, AuthStoreSlice } from './auth';
import { DeputiesStoreSlice, createDeputiesStoreSlice } from './deputies';

export type StoreState = DeputiesStoreSlice & AuthStoreSlice;

let store: UseBoundStore<StoreApi<StoreState>> | null;

export const initStore = (preloadedState: Partial<StoreState> = {}) => {
	return create<StoreState>((...cfg) => ({
		...createAuthStoreSlice(...cfg),
		...createDeputiesStoreSlice(...cfg),
		...preloadedState,
	}));
};

export const StoreContext = createContext<null | UseBoundStore<
	StoreApi<StoreState>
>>(null);

export const StoreProvider = ({
	children,
	store,
}: {
	children: React.ReactNode;
	store: UseBoundStore<StoreApi<StoreState>> | null;
}) => {
	return (
		<StoreContext.Provider value={store}>{children}</StoreContext.Provider>
	);
};

export function useBoundStore(): StoreState;
export function useBoundStore<T>(selector: (state: StoreState) => T): T;

export function useBoundStore<T = StoreState>(
	selector?: (state: StoreState) => T
) {
	const store = useContext(StoreContext)!;

	if (!selector) {
		return store.getState();
	}

	const values = store.getState();
	return selector(values);
}

export const initializeStore = (preloadedState: Partial<StoreState> = {}) => {
	let _store = store ?? initStore(preloadedState);

	// After navigating to a page with an initial Zustand state, merge that state
	// with the current state in the store, and create a new store
	if (preloadedState && store) {
		_store = initStore({
			...store.getState(),
			...preloadedState,
		});
		// Reset the current store
		store = null;
	}

	// For SSG and SSR always create a new store
	if (typeof window === 'undefined') return _store;
	// Create the store once in the client
	if (!store) store = _store;

	return _store;
};

export function useHydrate(initialState: Partial<StoreState> = {}) {
	const state =
		typeof initialState === 'string'
			? JSON.parse(initialState)
			: initialState;
	const store = React.useMemo(() => initializeStore(state), [state]);
	return store;
}
