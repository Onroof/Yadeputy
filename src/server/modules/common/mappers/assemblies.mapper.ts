import { Assembly } from '@prisma/client';
import { AssemblyDTO } from '../../../../common/dtos';

export class AssembliesMapper {
	public static mapToDto(
		assembly: Assembly,
		deputies_amount: number,
		fractions_amount: number,
		rating: number
	): AssemblyDTO {
		return {
			...assembly,
			fractions_amount,
			deputies_amount,
			rating,
		};
	}
}
