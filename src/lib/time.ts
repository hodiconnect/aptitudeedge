export const nowMs = () => Date.now();
export const daysAgo = (n: number) => new Date(Date.now() - n * 86400_000);
