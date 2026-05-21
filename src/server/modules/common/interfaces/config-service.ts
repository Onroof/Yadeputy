import {env} from '../../../../env/server.mjs';

export interface IConfigService {
	get<Value = unknown>(key: keyof typeof env): Value;
}
