export function toNumber(value, fallback = 0) {
    return value === null || value === undefined ? fallback : Number(value);
}

export function toPercent(part, total) {
    if (!total) return 0;
    return Number(((part / total) * 100).toFixed(2));
}