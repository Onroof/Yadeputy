import {UserKind as DbUserKind} from '@prisma/client';
import {UserKind} from '../../../../common/enums/user-kind';

export class UserKindMapper {
	public static mapToDbEntity(userKind: UserKind): DbUserKind {
		const map = {
			[UserKind.Deputy]: DbUserKind.DEPUTY,
			[UserKind.User]: DbUserKind.USER,
		} as const;

		return map[userKind];
	}

	public static mapToAppEntity(userKind: DbUserKind): UserKind {
		const map = {
			[DbUserKind.DEPUTY]: UserKind.Deputy,
			[DbUserKind.USER]: UserKind.User,
		} as const;

		return map[userKind];
	}
}
