import {PrismaClient} from '@prisma/client';
import {Result} from '../../../../common/utils';
import {ILogger} from '../../common/interfaces';

export class TokensRepository {
	constructor(
		private readonly prismaClient: PrismaClient,
		private readonly logger: ILogger
	) {}

	private get serviceName(): string {
		return this.constructor.name;
	}

	public async setRefreshToken(uid: string, token: string): Promise<Result> {
		try {
			await this.prismaClient.refreshToken.create({
				data: {
					user_id: uid,
					token: token
				}
			});

			return Result.Ok();
		} catch {
			this.logger.error(`${this.serviceName}: Could not set refresh token for user: ${uid}`);

			return Result.Fail();
		}
	}

	public async removeRefreshToken(uid: string, token: string): Promise<Result> {
		try {
			await this.prismaClient.refreshToken.delete({
				where: {
					user_id_token: {
						user_id: uid,
						token: token
					}
				}
			});

			return Result.Ok();
		} catch {
			this.logger.error(`${this.serviceName}: Could not delete refresh token ${token} of user ${uid}`);
			return Result.Fail();
		}
	}

	public async getRefreshToken(uid: string): Promise<Result<string>> {
		try {
			const token = await this.prismaClient.refreshToken.findFirst({
				where: {
					user_id: uid
				}
			});

			if (!token) {
				return Result.Fail();
			}

			return Result.Ok(token.token);
		} catch (error) {
			this.logger.error(`${this.serviceName}: Could not get refresh token for user: ${uid}`, error as Error);

			return Result.Fail();
		}
	}
}
