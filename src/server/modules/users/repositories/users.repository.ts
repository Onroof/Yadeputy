import {PrismaClient, User} from '@prisma/client';
import {Result} from '../../../../common/utils';
import {ILogger} from '../../common/interfaces';
import {UserError} from '../enums';

export class UsersRepository {
	constructor(
		private readonly prismaClient: PrismaClient,
		private readonly logger: ILogger
	) {}

	private get serviceName(): string {
		return this.constructor.name;
	}

	public async getUserById(params: GetUserByIdParams): Promise<Result<User, UserError>> {
		try {
			const user = await this.prismaClient.user.findFirst({
				where: {
					id: params.userId
				}
			});

			if (!user) {
				return Result.Fail(UserError.UserDoesNotExist);
			}

			return Result.Ok(user);
		} catch (e) {
			this.logger.error(`${this.serviceName}: Could not user with id: ${params.userId}`);

			return Result.Fail(UserError.InternalError);
		}
	}
}

export type GetUserByIdParams = {
	userId: string;
}
