import {StateCreator} from 'zustand';
import {UserDTO} from '../../common/dtos';

export const createAuthStoreSlice: StateCreator<
	AuthStoreSlice,
	[],
	[],
	AuthStoreSlice
> = (set) => ({
	user: undefined,
	setAuthUser(user: UserDTO) {
		set(() => ({
			user
		}));
	},
	removeAuthUser() {
		set(() => ({
			user: undefined
		}));
	}
});

export type AuthStoreSlice = {
	user?: UserDTO;
	removeAuthUser(): void;
	setAuthUser(user: UserDTO): void;
};
