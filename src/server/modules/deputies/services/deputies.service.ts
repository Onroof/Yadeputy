import {DeputyDTO} from '../../../../common/dtos';
import {Result} from '../../../../common/utils';
import {DeputiesError} from '../enums';
import {DeputiesMapper} from '../mappers';
import {DeputiesRepository} from '../repositories';

export class DeputiesService {
	constructor(
		private readonly deputiesRepoisitory: DeputiesRepository,
	) {}
}

type GetDeputyByIdParams = {
	deputyId: string;
};

type GetDeputiesOfAssemblyParams = {
	assemblyId: string;
};
