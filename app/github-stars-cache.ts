import snapshot from './github-stars.json' with { type: 'json' };

const stars: Readonly<Record<string, number>> = snapshot.stars;
export const githubStarsUpdatedAt = snapshot.updatedAt;

export function getGitHubStars(href: string): number | undefined {
  const repository = new URL(href).pathname.replace(/^\/|\/$/g, '').toLowerCase();
  return stars[repository];
}

export function sortByGitHubStars<T extends { href: string }>(items: readonly T[]): T[] {
  return [...items].sort((left, right) => (getGitHubStars(right.href) ?? -1) - (getGitHubStars(left.href) ?? -1));
}

export function formatStars(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(value >= 10_000_000 ? 0 : 1)}m`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(value >= 100_000 ? 0 : 1)}k`;
  return value.toLocaleString('en-US');
}
