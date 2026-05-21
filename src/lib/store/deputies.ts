import { StateCreator } from 'zustand';
import { DeputyDTO } from '../../common/dtos';

export const deputiesStoreSliceInitialState: DeputiesStoreSlice = {
	deputies: [],
};

export const createDeputiesStoreSlice: StateCreator<
	DeputiesStoreSlice,
	[],
	[],
	DeputiesStoreSlice
> = (set) => ({
	...deputiesStoreSliceInitialState,
	removeDeputy(id: DeputyDTO['id']) {
		set((state) => ({
			deputies: state.deputies.filter((deputy) => deputy.id !== id),
		}));
	},
});

export type DeputiesStoreSlice = {
	deputies: DeputyDTO[];
};
