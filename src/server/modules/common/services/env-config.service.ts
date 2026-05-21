import {env} from '../../../../env/server.mjs';
import {IConfigService} from '../interfaces';

export class EnvConfigService implements IConfigService {
	get<Value = unknown>(key: keyof typeof env): Value {
		return env[key] as unknown as Value;
	}
}
