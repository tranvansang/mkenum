export default function makeEnum<T extends string>(...values: T[]): { [k in T]: k; } & {
    $: T;
};
