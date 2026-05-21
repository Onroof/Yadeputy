import {IConfigService} from '../../common/interfaces';
import {AuthSessionBody} from '../../common/types';
import * as jwt from 'jsonwebtoken';
import {TokensRepository} from '../repositories';

export class SessionTokensService {
	public constructor(
		private readonly configService: IConfigService,
		private readonly tokensRepository: TokensRepository
	) {}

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

	public getSessionToken(params: GetSessionTokenParams): string {
		return jwt.sign(params, this.sessionTokenPrivateKey, {
			expiresIn: this.sessionTokenLifetime
		});
	}

	private validateToken(params: ValidateTokenParams): boolean {
		try {
			jwt.verify(params.token, params.privateKey);

			return true;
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

	public async validateRefreshToken(params: ValidateRefresThokenParams): Promise<boolean> {
		const isRefreshTokenValid = this.validateToken({
			token: params.token,
			privateKey: this.refreshTokenPrivateKey
		});

		if (!isRefreshTokenValid) {
			return false;
		}
		const refreshTokenResult = await this.tokensRepository.getRefreshToken(params.uid);

		return refreshTokenResult.chain(
			(token) => {
				return token === params.token;
			},
			() => false
		);
	}

	private getTokenPayload<Payload = unknown>(params: GetTokenPayloadParams): Payload {
		return jwt.decode(params.token) as Payload;
	}

	public getSessionTokenPayload(params: GetSessionTokenPayloadParams): AuthSessionBody {
		return this.getTokenPayload<AuthSessionBody>({
			token: params.token,
			privateKey: this.sessionTokenPrivateKey
		});
	}

	public getRefreshToken(params: GetRefreshTokenParams): string {
		return jwt.sign(params, this.refreshTokenPrivateKey, {expiresIn: this.refreshTokenLifetime});
	}
}

type GetSessionTokenParams = AuthSessionBody;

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
};

type GetTokenPayloadParams = {
	token: string;
	privateKey: string;
};

type GetSessionTokenPayloadParams = {
	token: string;
};

type GetRefreshTokenParams = {
	userId: string;
};
