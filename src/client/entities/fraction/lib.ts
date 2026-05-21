const FRACTION_ID_COLOR_MAP = new Map()
	.set('645b213d-8c62-4ab7-be84-3ba5f08334ba', '#cc1111')
	.set('22c2c1db-97e4-4a03-8424-3ea4423d6448', '#e61b23')
	.set('7f79c807-56ae-43a5-93a8-23f480e848ed', '#ff3322')
	.set('1a4386e2-408e-4629-a07f-0d86c0c82141', '#33cc33')
	.set('3ab4d2c1-de1c-4704-817b-e0b0a6d5e054', '#ffc11a')
	.set('2e215b0c-5fa6-4b7e-afc1-a1494622b30e', '#ffc20e')
	.set('5ddb5520-d7fe-4fa8-a18a-5a949fc550be', '#6fb80c')
	.set('a631458a-da72-4c11-b727-b5e5f1dc90f7', '#009933')
	.set('0ff598ba-272d-4a06-ac51-0e036c2a771b', '#47c2c0')
	.set('c5e718f9-a333-4107-8052-d50cfd03cbfd', '#6991d0')
	.set('7547609d-30a7-438d-b19b-0c7648866f01', '#0056b9')
	.set('ec50ad70-4284-41bb-acca-a96a4960c844', '#2E4ea4')
	.set('2ba20fd7-c534-49ed-a439-fe6c59fdb243', '#420f77')
	.set('b628f76f-9658-42fc-ae56-84fb54c17036', '#aaaaaa')
	.set('a1e4cc02-20c5-4d70-802d-d127dba8cba3', '#ffc003')
	.set('bf115d31-2945-46fc-8aea-4dde67752ed4', '#4488cc');

const FRACTION_FALLBACK_COLORS = [
	'black',
	'red',
	'green',
	'blue',
	'cyan',
	'orange',
	'purple',
];

export function getFractionColor(params: {
	fractionId: string;
	index: number;
}) {
	const { fractionId, index } = params;

	return (
		FRACTION_ID_COLOR_MAP.get(fractionId) ||
		FRACTION_FALLBACK_COLORS[index] ||
		'black'
	);
}

export function sortFractions(
	fractionDeputiesAmountMap: Record<string, number>
): [string, number][] {
	return Object.entries<number>(fractionDeputiesAmountMap).sort(
		([, amountA], [, amountB]) => amountB - amountA
	);
}

export function countTotalDeputiesAmount(
	fractionDeputiesAmountMap: Record<string, number>
): number {
	return Object.values<number>(fractionDeputiesAmountMap).reduce(
		(acc, value) => acc + value,
		0
	);
}

export const publicLib = {
	getFractionColor,
};
