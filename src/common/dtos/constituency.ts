export type ConstituencyParams = ConstituencyDTO;

export class ConstituencyDTO {
	public readonly id: string;
	public name: string;

	constructor(params: ConstituencyParams) {
		this.id = params.id;
		this.name = params.name;
	}
}
