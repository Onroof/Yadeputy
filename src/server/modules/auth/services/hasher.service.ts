import * as bcrypt from 'bcrypt';
import {IConfigService} from '../../common/interfaces';

export class HasherService {
	constructor(
		private readonly configService: IConfigService
	) {}

	private get saltRounds(): number {
		return this.configService.get('SALT_ROUNDS');
	}

	public async verifyPassword(params: VerifyPasswordParams): Promise<boolean> {
		return await bcrypt.compare(params.password, params.encodedPassword);
	}

	public async encodePassword(params: EncodePasswordParams): Promise<string> {
		const salt = await bcrypt.genSalt(this.saltRounds);

		return await bcrypt.hash(params.password, salt);
	}
}


type VerifyPasswordParams = {
	encodedPassword: string;
	password: string;
};

type EncodePasswordParams = {
	password: string;
};
