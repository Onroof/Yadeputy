import {Sex, UserKind} from '../enums';

type UserParams = UserDTO;

export class UserDTO {
	public readonly id: string;
	public readonly kind: UserKind;
	public email: string;
	public birth_date?: Date;

	avatar_url?: string;
	login?: string;
	phone?: string;
	sex?: Sex

	constructor(params: UserParams) {
		this.kind = params.kind;
		this.email = params.email;
		this.birth_date = params.birth_date;
		this.sex = params.sex;
		this.avatar_url = params.avatar_url;
		this.login = params.login;
		this.phone = params.phone;
		this.id = params.id;
	}
}
