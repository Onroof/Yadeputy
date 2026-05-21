
import {User} from '@prisma/client';
import {Result} from '../../../../common/utils';
import {UserError} from '../enums';
import {UsersRepository} from '../repositories/users.repository';

export class UserService {
	constructor(
		private readonly usersRepository: UsersRepository
	) {}

	public getUserById(params: GetUserByIdParams): Promise<Result<User, UserError>> {
		return this.usersRepository.getUserById(params)
	}
}

export type GetUserByIdParams = {
	userId: string;
}
