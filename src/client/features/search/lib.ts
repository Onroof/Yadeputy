export enum State {
	Idle = 'Idle',
	Loading = 'Loading',
}

export const publicLib = {
	SearchState: State,
} as const;
