export type DeputyDTO = {
	id: string;
	name: string;
	bio: string | null;
	rating: number;
	email: string | null;
	birth_year: number | null;
	news_link: string | null;

	assembly_id: string;
	assembly_name: string;
	fraction_id: string | null;
	fraction_name: string | null;
	constituency_id: string | null;
	constituency_name: string | null;
};
