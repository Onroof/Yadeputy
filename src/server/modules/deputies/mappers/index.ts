import {
	Constituency,
	Deputy,
	Fraction,
	Assembly,
	UserDeputyRating,
} from '@prisma/client';
import { DeputyDTO } from '../../../../common/dtos';

export class DeputiesMapper {
	public static mapToDTO(params: {
		deputy: Deputy;
		constituency: Constituency | null;
		assembly: Assembly;
		fraction: Fraction | null;
		rating_list: UserDeputyRating[] | null;
	}): DeputyDTO {
		const { deputy, constituency, assembly, fraction } = params;

		const rating_list = params.rating_list || [];

		return {
			...deputy,
			rating: Number(
				(
					rating_list.reduce((sum, value) => sum + value.value, 0) /
					rating_list.length
				).toFixed(1)
			),
			constituency_name: constituency?.number
				? `Избирательный округ №${constituency?.number}`
				: 'Единый избирательный округ',
			constituency_id: constituency?.id ?? null,
			assembly_id: assembly.id,
			assembly_name: assembly.name,
			fraction_id: fraction?.id ?? null,
			fraction_name: fraction?.name ?? null,
		};
	}
}
