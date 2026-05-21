export function getImageOfDeputy(deputyId: string): string {
	return `/assets/images/deputies/${deputyId}.jpg`;
}

export const IMAGE_PLACEHOLDER = '/assets/images/deputy-placeholder.png';

export const publicLib = { getImageOfDeputy, IMAGE_PLACEHOLDER };
