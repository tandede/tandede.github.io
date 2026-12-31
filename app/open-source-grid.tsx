'use client';

import Image from 'next/image';
import { memo, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { PiArrowRightBold, PiArrowUpRightBold, PiClockCounterClockwiseBold, PiMagnifyingGlassBold, PiSquaresFourBold, PiStarFill, PiXBold } from 'react-icons/pi';
import type { OpenSourceCardSummary } from './open-source-card-summaries';
import type { RepositoryCard } from './open-source-index';

const storyTabs = [
  { key: 'problem', label: '发现问题' },
  { key: 'reasoning', label: '问题思考' },
  { key: 'solution', label: '解决方法' },
] as const;

type StoryTabKey = (typeof storyTabs)[number]['key'];

function OpenSourceStory({ slug, summary, activeTab, lockedTab, setActiveTab, setLockedTab }: {
  slug: string;
  summary: OpenSourceCardSummary;
  activeTab: StoryTabKey;
  lockedTab: StoryTabKey | null;
  setActiveTab: (key: StoryTabKey) => void;
  setLockedTab: (key: StoryTabKey | null | ((current: StoryTabKey | null) => StoryTabKey | null)) => void;
}) {
  const selectTab = (key: StoryTabKey) => {
    setActiveTab(key);
    setLockedTab((current) => current === key ? null : key);
  };

  return <div className="opensource-story-switcher">
    <div className="opensource-story-tabs" role="tablist" aria-label="贡献摘要切换">
      {storyTabs.map((tab, index) => <button
        id={`${slug}-${tab.key}-tab`}
        className={activeTab === tab.key ? 'is-active' : undefined}
        type="button"
        role="tab"
        aria-selected={activeTab === tab.key}
        aria-controls={`${slug}-story-panel`}
        tabIndex={activeTab === tab.key ? 0 : -1}
        key={tab.key}
        onMouseEnter={() => {
          if (!lockedTab) setActiveTab(tab.key);
        }}
        onFocus={() => setActiveTab(tab.key)}
        onClick={() => selectTab(tab.key)}
        onKeyDown={(event) => {
          if (!['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(event.key)) return;
          event.preventDefault();
          const direction = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1;
          const nextIndex = (index + direction + storyTabs.length) % storyTabs.length;
          const nextKey = storyTabs[nextIndex].key;
          setActiveTab(nextKey);
          if (lockedTab) setLockedTab(nextKey);
          document.getElementById(`${slug}-${nextKey}-tab`)?.focus();
        }}
      >
        <span>0{index + 1}</span>
        <strong>{tab.label}</strong>
      </button>)}
    </div>
    <div
      id={`${slug}-story-panel`}
      className="opensource-story-panel"
      role="tabpanel"
      aria-labelledby={`${slug}-${activeTab}-tab`}
      key={activeTab}
    >
      <span>{storyTabs.find((tab) => tab.key === activeTab)?.label}</span>
      <p>{summary[activeTab]}</p>
      <small>{lockedTab === activeTab ? '已固定 · 再点一次解除' : '悬停预览 · 点击固定'}</small>
    </div>
  </div>;
}

const OpenSourceCard = memo(function OpenSourceCard({ item }: { item: RepositoryCard }) {
  const [activeTab, setActiveTab] = useState<StoryTabKey>('problem');
  const [lockedTab, setLockedTab] = useState<StoryTabKey | null>(null);
  const releaseLabel = item.badge;
  const contributionTotal = item.entries.length;
  const { reference: latestReference, date } = item.entries[0];
  const contributionLinkLabel = contributionTotal > 1 ? `查看全部 ${contributionTotal} 项贡献` : '查看完整贡献';
  const releaseCardFocus = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.blur();
  };
  const resetFloatingPreview = (event: MouseEvent<HTMLElement>) => {
    if (lockedTab) return;
    setActiveTab('problem');

    const focusedElement = document.activeElement;
    if (focusedElement instanceof HTMLElement && event.currentTarget.contains(focusedElement)) {
      focusedElement.blur();
    }
  };

  return <article className="opensource-card" id={`repository-${item.slug}`} data-glow style={{ '--repo-accent': item.accent } as CSSProperties} onMouseLeave={resetFloatingPreview}>
    <div className="opensource-face opensource-front">
      <div className="opensource-card-top">
        <div className="opensource-identity" data-long-release={(releaseLabel?.length ?? 0) > 10 || undefined}>
          {item.logo && <Image src={item.logo} alt="" width="50" height="50" />}
          <div>
            <h3>{item.name}</h3>
            <div className="opensource-meta">
              <span className="repo-stars" title={item.starsTitle}>
                <PiStarFill aria-hidden="true" />{item.stars ? `${item.stars} Stars` : 'Stars'}
              </span>
              <span className="opensource-contribution-count">{contributionTotal} 项贡献</span>
              {releaseLabel && <span className="opensource-release">{releaseLabel}</span>}
              {item.role !== 'CONTRIBUTOR' && <span className="opensource-role">{item.role}</span>}
            </div>
          </div>
        </div>
      </div>
      <div className="opensource-project">
        <p>{item.description}</p>
      </div>
      <a className="opensource-card-link" href={`/open-source/${item.slug}/`} target="_blank" rel="noopener noreferrer" aria-label={`在新标签页查看 ${item.name} 开源贡献详情`} onClick={releaseCardFocus}><span className="opensource-card-link-copy"><small>最新：{latestReference}{date ? ` · ${date}` : ''}</small><strong>{contributionLinkLabel}</strong></span><PiArrowRightBold aria-hidden="true" /></a>
    </div>
    <div className="opensource-face opensource-back">
      <div className="opensource-back-head"><strong>{item.name}</strong><span>{item.role} · {contributionTotal} 项</span></div>
      <OpenSourceStory slug={item.slug} summary={item.summary} activeTab={activeTab} lockedTab={lockedTab} setActiveTab={setActiveTab} setLockedTab={setLockedTab} />
      <a className="opensource-card-link" href={`/open-source/${item.slug}/`} target="_blank" rel="noopener noreferrer" onClick={releaseCardFocus}><span className="opensource-card-link-copy"><small>最新：{latestReference}{date ? ` · ${date}` : ''}</small><strong>{contributionLinkLabel}</strong></span><PiArrowRightBold aria-hidden="true" /></a>
    </div>
  </article>;
});

const pageSize = 12;

function normalize(text: string) {
  return text.normalize('NFKC').toLowerCase().replace(/(pr|issue)\s*#\s*/g, '$1 #').replace(/[-_·]/g, '');
}

export default function OpenSourceGrid({ items }: { items: RepositoryCard[] }) {
  const [query, setQuery] = useState('');
  const [timeline, setTimeline] = useState(false);
  const [limit, setLimit] = useState(pageSize);
  const search = useRef<HTMLInputElement>(null);
  const searching = Boolean(query.trim());
  const showList = timeline || searching;
  const entries = useMemo(() => items.flatMap(repo => repo.entries.map(entry => ({
    repo, entry,
    text: normalize([repo.name, repo.owner, entry.title, entry.topic, entry.reference, entry.via, entry.date, entry.version, entry.previousVersion].join(' ')),
  }))).sort((a, b) => (b.entry.date ?? '').localeCompare(a.entry.date ?? '')), [items]);
  const terms = normalize(query).trim().split(/\s+/);
  const matches = searching ? entries.filter(({ text }) => terms.every(term => text.includes(term))) : entries;

  function clearSearch() {
    setQuery('');
    setLimit(pageSize);
    search.current?.focus();
  }

  // A boundary link in a detail page can point back to any repository card.
  useEffect(() => {
    function revealRepository() {
      if (!location.hash.startsWith('#repository-')) return;
      setTimeline(false);
      setQuery('');
      setLimit(pageSize);
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: 'start', behavior: 'instant' }));
    }
    window.addEventListener('hashchange', revealRepository);
    return () => window.removeEventListener('hashchange', revealRepository);
  }, []);

  return <>
    <div className="repository-tools">
      <div className="repository-views" role="group" aria-label="浏览方式">
        <button type="button" aria-pressed={!showList} onClick={() => { setTimeline(false); setQuery(''); setLimit(pageSize); }}>
          <PiSquaresFourBold aria-hidden="true" />仓库 <span>{items.length}</span>
        </button>
        <button type="button" aria-pressed={showList} onClick={() => { setTimeline(true); setQuery(''); setLimit(pageSize); }}>
          <PiClockCounterClockwiseBold aria-hidden="true" />贡献记录 <span>{entries.length}</span>
        </button>
      </div>
      <div role="search" className="repository-search">
        <PiMagnifyingGlassBold aria-hidden="true" />
        <input ref={search} type="search" value={query} aria-label="搜索仓库、技术关键词、PR 编号或版本" placeholder="搜索仓库、关键词、PR 或版本"
          onChange={event => { setQuery(event.target.value); setLimit(pageSize); }}
          onKeyDown={event => { if (event.key === 'Escape' && searching) { event.preventDefault(); clearSearch(); } }} />
        {query && <button type="button" aria-label="清空搜索" onClick={clearSearch}><PiXBold aria-hidden="true" /></button>}
      </div>
    </div>
    <p role="status" className="repository-status">{searching ? `找到 ${matches.length} 项贡献` : timeline ? '按合入日期倒序排列，未注明日期的记录排在末尾' : ''}</p>
    <div data-reveal data-motion className="opensource-grid" hidden={showList}>
      {items.map(item => <OpenSourceCard item={item} key={item.slug} />)}
    </div>
    {showList && <div className="contribution-results">
      {matches.slice(0, limit).map(({ repo, entry }) => {
        const { version, previousVersion } = entry;
        const showPrevious = searching && previousVersion && terms.some(term =>
          normalize(previousVersion).includes(term) && !normalize(version ?? '').includes(term)
        );
        const label = showPrevious ? previousVersion : version;
        return <a key={repo.slug + '/' + entry.anchor} href={`/open-source/${repo.slug}/#${entry.anchor}`} target="_blank" rel="noopener noreferrer">
          <span className="result-repo"><Image src={repo.logo} alt="" width="24" height="24" />{repo.name}</span>
          <span className="result-title">{entry.title}</span>
          <span className="result-version">{label && <small>{label}</small>}</span>
          <span className="result-ref">{entry.reference}{entry.via && ` → ${entry.via}`}</span>
          <span className="result-date">{entry.date}</span>
          <PiArrowUpRightBold aria-hidden="true" />
        </a>;
      })}
      {matches.length === 0 && <div className="repository-empty">
        <strong>没有匹配的贡献</strong><p>试试仓库名称或编号，例如 Webots 或 #7238。</p>
        <button type="button" onClick={clearSearch}>清空搜索</button>
      </div>}
      {matches.length > limit && <button type="button" className="more-contributions" onClick={() => setLimit(limit + pageSize)}>
        显示更多 <span>{limit} / {matches.length}</span>
      </button>}
    </div>}
  </>;
}
