import { RatingDetails } from './model';

const DEFAULT_RATINGS: RatingDetails = {
	1: 0,
	2: 0,
	3: 0,
	4: 0,
	5: 0,
};

export function getRatingProgress(
	ratingDetails: RatingDetails
): Array<[string, number]> {
	const maxValue = Math.max(...Object.values(ratingDetails || {}));

	const progressEntries = Object.entries({
		...DEFAULT_RATINGS,
		...ratingDetails,
	}).map<[string, number]>(([key, value]) => [key, value / maxValue]);

	return progressEntries;
}

export const publicLib = { getRatingProgress, DEFAULT_RATINGS };
