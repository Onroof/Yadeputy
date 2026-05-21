import {Region} from '@prisma/client';
import {RegionDTO} from '../../../../common/dtos';

export class RegionMapper {
	public static mapToDTO(region: Region): RegionDTO {
		return new RegionDTO(region);
	}
}
