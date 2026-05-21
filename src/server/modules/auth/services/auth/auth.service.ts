import {UsersRepository, TokensRepository} from '../../repositories';
import {HasherService} from '../hasher.service';
import {SessionTokensService} from '../session-tokens.service';
import {UserKindMapper} from '../../../common/mappers';
import {UserKind} from '../../../../../common/enums/user-kind';
import {Result} from '../../../../../common/utils';
import {AuthError} from '../../enums';
import {User} from '@prisma/client';
import {UserDTO} from '../../../../../common/dtos';
import {UserMapper} from '../../../users/mappers/user.mapper';

export class AuthService {
	constructor(
		private readonly tokensRepository: TokensRepository,
		private readonly usersRepository: UsersRepository,
		private readonly hasherService: HasherService,
		private readonly sessionTokensService: SessionTokensService,
	) {}

	public async signIn(params: SignInParams): Promise<Result<{
		authToken: string;
		refreshToken: string;
		user: UserDTO
	}, AuthError>> {
		const userPasswordHash = await this.usersRepository.getUserPassword(params);

		if (userPasswordHash.isFailed) {
			return Result.Fail(AuthError.IncorrectLoginOrPassword);
		}

		const isMatching = userPasswordHash.mapSuccess((passwordHash) => {
			this.hasherService.verifyPassword({
				password: params.password,
				encodedPassword: passwordHash
			});
		})

		if (!isMatching) {
			return Result.Fail(AuthError.IncorrectLoginOrPassword);
		}

		const userResult = await this.usersRepository.getUserByLogin(params);

		return userResult
			.mapSuccess((user) => {
				const authToken = this.sessionTokensService.getSessionToken({
					uid: user.id,
					userKind: UserKindMapper.mapToAppEntity(user.kind)
				});

				const refreshToken = this.sessionTokensService.getRefreshToken({
					userId: user.id,
				});

				return {authToken, refreshToken, user};
			})
			.mapError(() => AuthError.IncorrectLoginOrPassword)
			.andThen(async ({refreshToken, user, authToken}) => {
				const setTokenResult = await this.tokensRepository.setRefreshToken(user.id, refreshToken);

				return setTokenResult
					.mapSuccess(() => ({
						authToken,
						refreshToken,
						user: UserMapper.mapToDto(user)
					}))
					.mapError(() => AuthError.InternalError)
			})
	}

	public async signUp(params: SignUpParams): Promise<Result<{
		authToken: string;
		refreshToken: string;
		user: UserDTO
	}, AuthError>> {
		const isEmailTakenResult = await this.usersRepository.isEmailTaken(params);

		if (isEmailTakenResult.isFailed) {
			return Result.Fail(AuthError.InternalError);
		}

		if (isEmailTakenResult.value) {
			return Result.Fail(AuthError.EmailIsTaken);
		}

		if (this.isPasswordWeak(params.password)) {
			return Result.Fail(AuthError.WeakPassword);
		}

		const hashedPassword = await this.hasherService.encodePassword(params);
		const userResult = await this.usersRepository.createUser({
			email: params.email,
			kind: params.kind,
			password: hashedPassword
		});

		return userResult
			.andThen((user) =>
				Result.Ok<[User, string]>([user, this.sessionTokensService.getSessionToken({
					uid: user.id,
					userKind: UserKindMapper.mapToAppEntity(user.kind)
				})])
			)
			.andThen(([user, sessionToken]) => Result.Ok<[User, string, string]>([
				user,
				sessionToken,
				this.sessionTokensService.getRefreshToken({
					userId: user.id,
				})
			]))
			.chain<Promise<Result<{authToken: string; refreshToken: string; user: UserDTO}, AuthError>>>(
				async ([
					user,
					authToken,
					refreshToken
				]) => {
					const setRefreshTokenResult = await this.tokensRepository.setRefreshToken(user.id, refreshToken);

					return setRefreshTokenResult
						.mapSuccess(() => ({
							authToken,
							refreshToken,
							user: UserMapper.mapToDto(user)
						}))
						.mapError(() => AuthError.InternalError);
				},
				() => Promise.resolve(Result.Fail<
					AuthError,
					{authToken: string; refreshToken: string; user: UserDTO}
				>(AuthError.InternalError)));
	}

	private isPasswordWeak(password: string): boolean {
		if (password.length < 8) {
			return true;
		}
		// TODO: Add more password strength checks

		return false;
	}

	public async signOut(params: SignOutParams): Promise<Result<undefined, undefined>> {
		const isSucceeded = await this.tokensRepository.removeRefreshToken(params.userId, params.refreshToken);

		return isSucceeded ? Result.Ok() : Result.Fail();
	}

	public isDeputy(params: IsAdminParams): boolean {
		const {userKind} = this.sessionTokensService.getSessionTokenPayload(params);
		return userKind === UserKind.Deputy;
	}

	public getUserId(params: GetUserIdParams): string {
		return this.sessionTokensService.getSessionTokenPayload(params).uid;
	}

	public async getUser(params: GetUserParams): Promise<Result<UserDTO | undefined>> {
		const getUserResult = await this.usersRepository.getUserById({
			id: params.id
		});

		return getUserResult.mapSuccess((user: User) => {
			return UserMapper.mapToDto(user);
		});
	}

	public async updateAuth(params: UpdateAuthParams): Promise<Result<{
		authToken: string;
		refreshToken: string;
	}, AuthError>> {
		const {refreshToken, authToken} = params;

		if (!this.sessionTokensService.validateSessionToken({token: authToken})) {
			return Result.Fail(AuthError.Forbidden);
		}

		const {
			uid: uid,
			userKind
		} = this.sessionTokensService.getSessionTokenPayload({token: authToken});
		if (!this.sessionTokensService.validateRefreshToken({token: refreshToken, uid})) {
			return Result.Fail(AuthError.Forbidden);
		}

		this.tokensRepository.removeRefreshToken(uid, refreshToken);

		const newAuthToken = this.sessionTokensService.getSessionToken({
			uid: uid,
			userKind
		});
		const newRefreshToken = this.sessionTokensService.getRefreshToken({
			userId: uid
		});

		this.tokensRepository.setRefreshToken(uid, newRefreshToken);

		return Result.Ok({
			authToken: newAuthToken,
			refreshToken: newRefreshToken
		});
	}
}

type SignInParams = {
	login: string;
	password: string;
} | {
	email: string;
	password: string;
};

type SignOutParams = {
	userId: string;
	refreshToken: string;
};

type SignUpParams = {
	email: string;
	password: string;
	kind: UserKind;
};

type IsAdminParams = {
	token: string;
};

type GetUserIdParams = {
	token: string;
};

type GetUserParams = {
	id: string;
};

type UpdateAuthParams = {
	authToken: string;
	refreshToken: string;
};
