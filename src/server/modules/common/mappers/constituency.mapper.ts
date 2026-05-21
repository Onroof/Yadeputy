import {Constituency} from '@prisma/client';
import {ConstituencyDTO} from '../../../../common/dtos';

export class ConstituencyMapper {
	public static mapToDTO(constituency: Constituency): ConstituencyDTO {
		return new ConstituencyDTO({
			...constituency,
			name: Number(constituency?.number)
				? `Избирательный округ №${constituency?.number}`
				: 'Единый избирательный округ'
		});
	}
}
