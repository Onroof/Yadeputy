import {PrismaClient} from '@prisma/client';
import {EnvConfigService} from '../common/services/env-config.service';
import {TokensRepository, UsersRepository} from './repositories';
import {AuthService} from './services/auth';
import {HasherService} from './services/hasher.service';
import {SessionTokensService} from './services/session-tokens.service';


export function bootstrapAuthModule(prismaClient: PrismaClient): {
	authService: AuthService
} {
	const configService = new EnvConfigService();
	const tokensRepository = new TokensRepository(prismaClient, console);
	const usersRepository = new UsersRepository(prismaClient, console);

	const hasherService = new HasherService(configService);
	const sessionTokensService = new SessionTokensService(configService, tokensRepository);

	const authService = new AuthService(
		tokensRepository,
		usersRepository,
		hasherService,
		sessionTokensService
	);

	return {authService}
}
