export type RegionParams = RegionDTO;

export class RegionDTO {
	public readonly id: string;
	public name: string;

	constructor(params: RegionParams) {
		this.name = params.name;
		this.id = params.id;
	}
}
