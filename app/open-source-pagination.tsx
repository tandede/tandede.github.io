import Link from 'next/link';
import { PiArrowLeftBold, PiArrowRightBold } from 'react-icons/pi';
import { sortByGitHubStars } from './github-stars-cache';
import { openSourceProjects } from './open-source-data';

const orderedItems = sortByGitHubStars(openSourceProjects);

export default function OpenSourcePagination({ currentSlug }: { currentSlug: string }) {
  const index = orderedItems.findIndex((item) => item.slug === currentSlug);
  if (index < 0) return null;
  const previous = orderedItems[index - 1];
  const next = orderedItems[index + 1];

  return <nav className="detail-pagination" aria-label="按 GitHub Star 排序切换开源贡献">
    {previous
      ? <Link href={`/open-source/${previous.slug}/`} data-glow><PiArrowLeftBold aria-hidden="true" /><span><small>上一个</small>{previous.name}</span></Link>
      : <Link href={`/#repository-${currentSlug}`} data-glow><PiArrowLeftBold aria-hidden="true" /><span><small>返回首页</small>仓库贡献首项</span></Link>}
    {next
      ? <Link href={`/open-source/${next.slug}/`} data-glow><span><small>下一个</small>{next.name}</span><PiArrowRightBold aria-hidden="true" /></Link>
      : <Link href={`/#repository-${currentSlug}`} data-glow><span><small>返回首页</small>仓库贡献末项</span><PiArrowRightBold aria-hidden="true" /></Link>}
  </nav>;
}
