type FractionParams = FractionDTO;
export class FractionDTO {
	public readonly id: string;
	public readonly name: string;

	constructor(params: FractionParams) {
		this.id = params?.id;
		this.name = params?.name;
	}
}
