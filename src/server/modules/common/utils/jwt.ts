import * as jwt from 'jsonwebtoken';
import {UserKind} from '../../../../common/enums';
import {env} from '../../../../env/server.mjs';
import {AuthSessionBody} from '../types';

const AUTH_SECRET = env.SESSION_TOKEN_PRIVATE_KEY;
const REFRESH_SECRET = env.REFRESH_TOKEN_PRIVATE_KEY;
const AUTH_LIFETIME = env.SESSION_TOKEN_LIFETIME;
const REFRESH_LIFETIME = env.REFRESH_TOKEN_LIFETIME;

// AUTH

export function verifyAuthToken(token: string): boolean {
	try {
		jwt.verify(token, AUTH_SECRET);
		return true;
	} catch {
		return false;
	}
}

export function unpackAuthToken<T>(token: string): T {
	return jwt.decode(token) as T;
}

// REFRESH

export function verifyRefreshToken(token: string): boolean {
	try {
		jwt.verify(token, REFRESH_SECRET);
		return true;
	} catch {
		return false;
	}
}

export function unpackRefreshToken<T>(token: string): T {
	return jwt.decode(token) as T;
}


// SIGN

export function signRefreshToken(data: {
	uid: string;
}): string {
	return jwt.sign(data, REFRESH_SECRET, {
		expiresIn: REFRESH_LIFETIME
	});
}

export function signAuthToken(data: AuthSessionBody): string {
	return jwt.sign(data, AUTH_SECRET, {
		expiresIn: AUTH_LIFETIME
	});
}
