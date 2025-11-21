export function getTable(memo: string, returnBoolean = false): string | boolean {
	// Extract the last numeric table reference (e.g., "TABLE 5") from the memo string.

	const match = memo.match(/TABLE\s+(\d+)(?=\b(?!\w)|\s|$)(?!.*TABLE)/);

	if (returnBoolean) {
		return !!match;
	}

	return match ? match[1] : 'no table information found';
}
