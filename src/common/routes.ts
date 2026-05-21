export class Routes {
	public static readonly Auth = {
		root: 'auth.',
		signIn: 'signIn',
		signUp: 'signUp',
		signOut: 'signOut',
		getUser: 'getUser',
		refreshAuth: 'refreshAuth',
	} as const;

	public static readonly User = {
		root: 'user.',
		getProfile: 'getProfile'
	} as const;

	public static readonly Deputy = {
		root: 'deputy.',
		getById: 'getById',
		getOfAssembly: 'getOfAssembly',
		find: 'find'
	} as const;
}
