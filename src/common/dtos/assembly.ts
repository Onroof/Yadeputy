export type AssemblyDTO = {
	id: string;
	name: string;

	rating: number;
	deputies_amount: number;
	fractions_amount: number;

	link: string | null;
	news_link: string | null;
	laws_link: string | null;
};
