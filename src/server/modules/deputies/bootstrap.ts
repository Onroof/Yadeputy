import {PrismaClient} from '@prisma/client';
import {DeputiesRepository} from './repositories';
import {DeputiesService} from './services';

export function bootstrapDeputiesModule(prismaClient: PrismaClient) {
	const logger = console;
	const deputiesRepository = new DeputiesRepository(
		prismaClient,
		logger
	);

	const deputiesService = new DeputiesService(
		deputiesRepository
	);

	return {deputiesService};
}
