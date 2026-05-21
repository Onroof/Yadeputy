import * as bcrypt from 'bcrypt';
import {env} from '../../../../env/server.mjs';

export function verifyPassword({
	password,
	encodedPassword
}: {password: string, encodedPassword: string}): Promise<boolean> {
	return bcrypt.compare(password, encodedPassword);
}

export async function encodePassword(password: string): Promise<string> {
	const salt = await bcrypt.genSalt(env.SALT_ROUNDS);

	return await bcrypt.hash(password, salt);
}
