// eslint-disable-next-line @typescript-eslint/no-explicit-any
type FunctionDefinition = (...args: any) => any;

const TIMEOUT_MAP = new Map<FunctionDefinition, NodeJS.Timeout>();

export function debounce<T extends FunctionDefinition>(func: T, time: number) {
	return (...args: Parameters<T>) => {
		const timeout = TIMEOUT_MAP.get(func);

		if (timeout !== null) {
			clearTimeout(timeout);
		}

		TIMEOUT_MAP.set(
			func,
			setTimeout(() => {
				func.apply(func, args);
				TIMEOUT_MAP.delete(func);
			}, time)
		);
	};
}
