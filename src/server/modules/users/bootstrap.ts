import {PrismaClient} from '@prisma/client';
import {UsersRepository} from './repositories/users.repository';
import {UserService} from './services';

export function bootstrapUsersModule(prismaClient: PrismaClient): {
	userService: UserService
} {
	const logger = console;
	const usersRepository = new UsersRepository(
		prismaClient,
		logger
	);
	const userService = new UserService(usersRepository);

	return {
		userService
	};
}
