import { formatStars, getGitHubStars, githubStarsUpdatedAt, sortByGitHubStars } from './github-stars-cache';
import { contributionLinkLabel, contributionTitle } from './open-source-contribution';
import { openSourceProjects } from './open-source-data';
import { openSourceCardSummaries } from './open-source-card-summaries';

// Keep the full case studies and release evidence on the server.
export const repositories = sortByGitHubStars(openSourceProjects).map(project => {
  const count = getGitHubStars(project.href);
  const entries = [
    { ...project, id: '', title: contributionTitle(project.visualization) },
    ...project.contributions ?? [],
  ];
  return {
    slug: project.slug,
    name: project.name,
    owner: new URL(project.href).pathname.slice(1),
    role: project.role,
    logo: project.logo,
    accent: project.accent,
    description: project.function,
    summary: openSourceCardSummaries[project.slug] ?? {
      problem: project.problem, reasoning: project.reasoning, solution: project.solution,
    },
    stars: count == null ? undefined : formatStars(count),
    starsTitle: count == null ? undefined : `${count.toLocaleString('en-US')} GitHub Stars · ${githubStarsUpdatedAt.slice(0, 10)}`,
    badge: project.release?.showOnCard === false ? undefined : project.release?.label,
    entries: entries.map(entry => ({
      anchor: entry.id ? `contribution-${entry.id}` : 'contribution',
      title: entry.title,
      topic: entry.visualization,
      reference: contributionLinkLabel(entry.prHref),
      via: entry.integratedVia && contributionLinkLabel(entry.integratedVia),
      date: entry.mergedAt,
      version: entry.release?.label,
      previousVersion: entry.priorRelease?.label,
    })),
  };
});

export type RepositoryCard = (typeof repositories)[number];
export const contributionCount = repositories.reduce((total, repo) => total + repo.entries.length, 0);
