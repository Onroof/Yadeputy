import {IConfigService} from '../interfaces';
import * as jwt from 'jsonwebtoken';
import {PrismaClient} from '@prisma/client';

export class TokenSession {
	constructor(
		private configService: IConfigService
	) {}
	private validateToken(params: ValidateTokenParams): boolean {
		try {
			jwt.verify(params.token, params.privateKey);

			return true;
		} catch {
			return false;
		}
	}

	public async validateRefreshToken(params: ValidateRefresThokenParams): Promise<boolean> {
		const isRefreshTokenValid = this.validateToken({
			token: params.token,
			privateKey: this.refreshTokenPrivateKey
		});

		if (!isRefreshTokenValid) {
			return false;
		}

		try {
			const refreshToken = await params.prisma.refreshToken.findFirst({
				where: {
					user_id: params.uid
				}
			});

			return refreshToken?.token === params.token;
		} catch {
			return false;
		}
	}

	public validateSessionToken(params: ValidateSessionTokenParams): boolean {
		return this.validateToken({
			token: params.token,
			privateKey: this.sessionTokenPrivateKey
		});
	}

	private get sessionTokenPrivateKey(): string {
		return this.configService.get('SESSION_TOKEN_PRIVATE_KEY');
	}


	private get sessionTokenLifetime(): number {
		return this.configService.get('SESSION_TOKEN_LIFETIME');
	}

	private get refreshTokenPrivateKey(): string {
		return this.configService.get('REFRESH_TOKEN_PRIVATE_KEY');
	}


	private get refreshTokenLifetime(): number {
		return this.configService.get('REFRESH_TOKEN_LIFETIME');
	}
}

type ValidateTokenParams = {
	token: string;
	privateKey: string;
};

type ValidateSessionTokenParams = {
	token: string;
};

type ValidateRefresThokenParams = {
	token: string;
	uid: string;
	prisma: PrismaClient
};
