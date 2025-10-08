export function autofiller(str, array, length) {
	let filtered = array.filter((el) =>
		el.toLocaleLowerCase().includes(str.toLocaleLowerCase()),
	)

	return typeof length === 'number' ? filtered.slice(0, length) : filtered
}
