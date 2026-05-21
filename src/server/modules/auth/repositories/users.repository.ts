import {PrismaClient, User} from '@prisma/client';
import {TRPCError} from '@trpc/server';
import {UserKind} from '../../../../common/enums';
import {Result} from '../../../../common/utils';
import {ILogger} from '../../common/interfaces';
import {UserKindMapper} from '../../common/mappers';

export class UsersRepository {
	constructor(
		private readonly prismaClient: PrismaClient,
		private readonly logger: ILogger
	) {}

	private get serviceName(): string {
		return this.constructor.name;
	}

	public async getUserPassword(params: GetUserPasswordParams): Promise<Result<string>> {
		const where = 'login' in params
			? {login: params.login}
			: {email: params.email};

		try {
			const user = await this.prismaClient.user.findFirst({where});

			if (!user?.password || !user.password) {
				throw new TRPCError({
					code: 'INTERNAL_SERVER_ERROR',
					message: 'no password'
				})
			}

			return Result.Ok(user.password);
		} catch {
			const userIdentifier = 'login' in params ? params.login : params.email;

			this.logger.error(`${this.serviceName}: Could not get password of user: ${userIdentifier}`);
			return Result.Fail();
		}
	}

	public async getUserById(params: GetUserByIdParams): Promise<Result<User>> {
		const where = {
			id: params.id
		};

		try {
			const user = await this.prismaClient.user.findFirst({where});

			if (!user) {
				return Result.Fail();
			}

			return Result.Ok(user);
		} catch {
			this.logger.error(`${this.serviceName}: Could not get user: ${params.id}`);
			return Result.Fail();
		}
	}

	public async getUserByLogin(params: GetUserByLoginParams): Promise<Result<User>> {
		const where = 'login' in params
			? {login: params.login}
			: {email: params.email};

		try {
			const user = await this.prismaClient.user.findFirst({where});

			if (!user) {
				return Result.Fail();
			}

			return Result.Ok(user);
		} catch {
			const userIdentifier = 'login' in params ? params.login : params.email;

			this.logger.error(`${this.serviceName}: Could not get user: ${userIdentifier}`);
			return Result.Fail();
		}
	}

	public async createUser(params: CreateUserParams): Promise<Result<User>> {
		try {
			const user = await this.prismaClient.user.create({
				data: {
					email: params.email,
					password: params.password,
					kind: UserKindMapper.mapToDbEntity(params.kind)
				}
			})

			return Result.Ok(user);
		} catch (error) {
			this.logger.error(`${this.serviceName}: Could not create user with email ${params.email}`, error as Error);
			return Result.Fail();
		}
	}

	public async isEmailTaken(params: IsEmailTakenParams): Promise<Result<boolean, Error>> {
		try {
			const user = await this.prismaClient.user.findFirst({
				where: {
					email: params.email,
				}
			})

			return Result.Ok(!!user);
		} catch (error) {
			this.logger.error(`${this.serviceName}: Email is taken ${params.email}`, error as Error);
			return Result.Fail(error as Error);
		}
	}
}

type GetUserPasswordParams = {
	login: string;
} | {
	email: string;
};

type CreateUserParams = {
	email: string;
	password: string;
	kind: UserKind;
};

type IsEmailTakenParams = {
	email: string;
};

export type GetUserByLoginParams = {
	login: string;
} | {
	email: string;
};

export type GetUserByIdParams = {
	id: string;
};
