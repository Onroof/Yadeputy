import { Assembly, Fraction, UserAssemblyRating } from '@prisma/client';

export interface IAssemblyQuery {
	find_one(params: { assembly_id: string }): Promise<Assembly | null>;

	get_user_rating(params: {
		assembly_id: string;
		user_id: string;
	}): Promise<UserAssemblyRating | null>;

	get_users_rates(params: {
		assembly_id: string;
		precision?: number;
	}): Promise<number | null>;

	get_rating_details(params: {
		assembly_id: string;
	}): Promise<Record<string, number>>;

	get_fractions(params: { assembly_id: string }): Promise<Fraction[]>;

	get_fraction_distibution(params: {
		assembly_id: string;
	}): Promise<Record<string, number>>;
}
