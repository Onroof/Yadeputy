export function debounce<T extends (...args: unknown[]) => unknown>(
	func: T,
	time: number
) {
	let timeout: NodeJS.Timeout | null = null;

	return (...args: Parameters<T>) => {
		if (timeout !== null) {
			clearTimeout(timeout);
		}

		timeout = setTimeout(() => func.apply(func, args), time);
	};
}
