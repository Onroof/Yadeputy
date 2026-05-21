import {Constituency, Deputy, PrismaClient, Region} from '@prisma/client';
import {Result} from '../../../../common/utils';
import {ILogger} from '../../common/interfaces';
import {DeputiesError} from '../enums';

export class DeputiesRepository {
	constructor(
		private readonly prismaClient: PrismaClient,
		private readonly logger: ILogger
	) {}

	private get serviceName(): string {
		return this.constructor.name;
	}

	public async getDeputyById(params: GetDeputyByIdParams): Promise<Result<{
		deputy: Deputy,
		region: Region,
		constituency: Constituency
	}, DeputiesError>> {
		try {
			const result = await this.prismaClient.deputy.findFirst({
				where: {
					id: params.deputyId
				},
				include: {
					constituency: true,
					region: true
				}
			});

			if (!result) {
				return Result.Fail(DeputiesError.NotFound);
			}

			return Result.Ok({
				deputy: result,
				constituency: result.constituency!,
				region: result.region!
			});
		} catch (error) {
			const deputyId = params.deputyId;
			this.logger.error(`${this.serviceName}: Could not find deputy with id ${deputyId}`);
			return Result.Fail(DeputiesError.InternalError);
		}
	}

	public async getDeputiesOfAssembly(params: GetDeputiesOfAssemblyParams): Promise<Result<{
		deputy: Deputy,
		region: Region,
		constituency: Constituency
	}[], DeputiesError>> {
		try {
			const result = await this.prismaClient.deputy.findMany({
				where: {
					assembly_id: params.assemblyId
				},
				include: {
					constituency: true,
					region: true
				}
			});

			if (!result) {
				return Result.Fail(DeputiesError.NotFound);
			}

			return Result.Ok(result.map((responseUnit) => ({
				deputy: responseUnit,
				region: responseUnit.region!,
				constituency: responseUnit.constituency!
			})));
		} catch (error) {
			const assemblyId = params.assemblyId;
			this.logger.error(`${this.serviceName}: Could not find deputies of assembly with id ${assemblyId}`);
			return Result.Fail(DeputiesError.InternalError);
		}
	}
}

type GetDeputyByIdParams = {
	deputyId: string;
};

type GetDeputiesOfAssemblyParams = {
	assemblyId: string;
};
