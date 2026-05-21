import {User} from '@prisma/client';
import {UserDTO} from '../../../../common/dtos';
import {UserKindMapper, SexMapper} from '../../common/mappers';

export class UserMapper {
	public static mapToDto(user: User): UserDTO {
		return new UserDTO({
			id: user.id,
			kind: UserKindMapper.mapToAppEntity(user.kind),
			email: user.email,
			birth_date: user.birth_date || undefined,
			sex: user.sex && SexMapper.mapToAppEntity(user.sex) || undefined,
			avatar_url: user.avatar_url || undefined,
			login: user.login || undefined,
			phone: user.phone || undefined,
		});
	}
}
