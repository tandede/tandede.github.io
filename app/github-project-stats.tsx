import { PiStarFill } from 'react-icons/pi';
import { formatStars, getGitHubStars, githubStarsUpdatedAt } from './github-stars-cache';

export default function GitHubStars({ repositoryUrl }: { repositoryUrl: string }) {
  const stars = getGitHubStars(repositoryUrl);
  if (stars === undefined) return null;

  return <span className="detail-title-stars" title={`${stars.toLocaleString('en-US')} GitHub Stars · ${githubStarsUpdatedAt.slice(0, 10)}`}>
    <PiStarFill aria-hidden="true" /><strong>{formatStars(stars)}</strong><small>Stars</small>
  </span>;
}
