const ESCAPE_MAP = new Map()
	.set('&', '&amp;')
	.set('<', '&lt;')
	.set('>', '&gt;')
	.set('"', '&quot;')
	.set("'", '&#x27;')
	.set("/", '&#x2F;');

const ESCAPE_REVERSE_MAP = new Map(
	Array.from(ESCAPE_MAP.entries())
		.map(([key, value]) => [value, key])
);

export function escapeComment(comment: string): string {
	let escaped_comment = '';

	for (const letter of comment) {
		if (ESCAPE_MAP.has(letter)) {
			escaped_comment += ESCAPE_MAP.get(letter);
			continue;
		}

		escaped_comment += letter;
	}

	return escaped_comment;
}

export function unescapeComment(comment: string): string {
	let unescaped_comment = '';
	let currentCharSet: string | null = null;

	for (const letter of comment) {
		if (letter === '&') {
			currentCharSet = letter;
			continue;
		}

		if (letter === ';') {
			currentCharSet += letter;
			const originalChar = ESCAPE_REVERSE_MAP.get(currentCharSet);

			currentCharSet = null;
			unescaped_comment += originalChar;
			continue;
		}

		if (currentCharSet === null) {
			unescaped_comment += letter;
			continue;
		}

		currentCharSet += letter;
	}

	return unescaped_comment;
}

export function formatDate(date: Date) {
	return `${date.getDate()}.${date.getMonth()}.${date.getFullYear()}`;
}
