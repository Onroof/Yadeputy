import { DeputyDTO } from './deputy';

type AssemblyDeputiesParams = AssemblyDeputiesDTO;

export class AssemblyDeputiesDTO {
	public readonly assembly_id: string;
	public deputies: DeputyDTO[];

	constructor(params: AssemblyDeputiesParams) {
		this.deputies = params.deputies;
		this.assembly_id = params.assembly_id;
	}
}
