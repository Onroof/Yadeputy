export enum AuthError {
	AlreadyAuthorized = 'AlreadyAuthorized',
	Unauthorized = 'Unauthorized',
	AuthExpired = 'AuthExpired',
	Forbidden = 'Forbidden',
	WeakPassword = 'WeakPassword',
	EmailIsTaken = 'EmailIsTaken',
	IncorrectLoginOrPassword = 'IncorrectLoginOrPassword',
	InternalError = 'InternalError'
}
