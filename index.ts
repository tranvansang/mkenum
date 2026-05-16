export default function makeEnum<T extends string>(
	...values: T[]
) {
	return Object.fromEntries(values.map(value => [value, value])) as {[k in T]: k} & {$: T}
}
