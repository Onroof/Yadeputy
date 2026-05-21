import {Sex as DbSex} from '@prisma/client';
import {Sex} from '../../../../common/enums';

export class SexMapper {
	public static mapToDbEntity(sex: Sex): DbSex {
		const map = {
			[Sex.Male]: DbSex.MALE,
			[Sex.Female]: DbSex.FEMALE,
		} as const;

		return map[sex];
	}

	public static mapToAppEntity(sex: DbSex): Sex {
		const map = {
			[DbSex.MALE]: Sex.Male,
			[DbSex.FEMALE]: Sex.Female,
		} as const;

		return map[sex];
	}
}
