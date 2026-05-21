import { create, StateCreator } from 'zustand';
import { UserDTO } from '../../../common/dtos';
import { Sex, UserKind } from '../../../common/enums';

type User = {
	id: string;
	kind: UserKind;
	email: string;

	birth_date?: Date;
	avatar_url?: string;
	login?: string;
	phone?: string;
	sex?: Sex;
};

export const useCurrentUser = create<AuthStoreSlice, []>((set) => ({
	user: undefined,
	setAuthUser(user: User) {
		set(() => ({
			user,
		}));
	},
	removeAuthUser() {
		set(() => ({
			user: undefined,
		}));
	},
}));

export const createAuthStoreSlice: StateCreator<
	AuthStoreSlice,
	[],
	[],
	AuthStoreSlice
> = (set) => ({
	user: undefined,
	setAuthUser(user: User) {
		set(() => ({
			user,
		}));
	},
	removeAuthUser() {
		set(() => ({
			user: undefined,
		}));
	},
});

export type AuthStoreSlice = {
	user?: User;
	removeAuthUser(): void;
	setAuthUser(user: UserDTO): void;
};
