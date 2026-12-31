'use client';

import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  PiArticle,
  PiBrain,
  PiBriefcaseBold,
  PiCpu,
  PiEnvelope,
  PiFolderOpenBold,
  PiGlobeHemisphereWest,
  PiHouseBold,
  PiListBold,
  PiPushPinBold,
  PiPushPinSlashBold,
  PiSidebarSimpleBold,
  PiXBold,
} from 'react-icons/pi';
import { SiGithub } from 'react-icons/si';

const navigationItems = [
  { href: '#top', label: '首页', english: 'HOME', icon: PiHouseBold },
  { href: '#focus', label: '研究方向', english: 'RESEARCH', icon: PiBrain },
  { href: '#research', label: '所选论文', english: 'SELECTED PUBLICATIONS', icon: PiArticle },
  { href: '#experience', label: '实习经历', english: 'EXPERIENCE', icon: PiBriefcaseBold },
  { href: '#projects', label: '代表项目', english: 'PROJECTS', icon: PiFolderOpenBold },
  { href: '#product', label: '个人产品', english: 'INDEPENDENT PRODUCT', icon: PiGlobeHemisphereWest },
  { href: '#opensource', label: '开源贡献', english: 'OPEN SOURCE', icon: SiGithub },
  { href: '#contact', label: '联系我', english: 'CONTACT', icon: PiEnvelope },
];

const pinKey = 'portfolio-nav-pinned';

function savePin(pinned: boolean) {
  try {
    window.localStorage.setItem(pinKey, String(pinned));
  } catch {
    // Pinning still works for this page when browser storage is disabled.
  }
}

export default function NavigationShell() {
  const [mode, setMode] = useState<'closed' | 'preview' | 'open'>('closed');
  const [pinned, setPinned] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const visible = pinned || mode !== 'closed';

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1161px)');
    const syncLayout = () => {
      setMode('closed');
      try {
        setPinned(desktop.matches && window.localStorage.getItem(pinKey) === 'true');
      } catch {
        setPinned(false);
      }
    };
    const frame = window.requestAnimationFrame(syncLayout);
    desktop.addEventListener('change', syncLayout);
    return () => {
      window.cancelAnimationFrame(frame);
      desktop.removeEventListener('change', syncLayout);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('nav-layout-open', pinned);
    return () => document.documentElement.classList.remove('nav-layout-open');
  }, [pinned]);

  const close = useCallback(() => {
    if (panel.current?.contains(document.activeElement)) toggle.current?.focus({ preventScroll: true });
    if (pinned) {
      setPinned(false);
      savePin(false);
    }
    setMode('closed');
  }, [pinned]);

  useEffect(() => {
    if (!visible) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      if (pinned && !panel.current?.contains(document.activeElement) && document.activeElement !== toggle.current) return;
      close();
    };
    const dismissOutside = (event: Event) => {
      if (pinned || !(event.target instanceof Element)) return;
      if (!event.target.closest('.side-nav-shell, .nav-toggle, .side-nav-backdrop')) setMode('closed');
    };
    window.addEventListener('keydown', handleEscape);
    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('focusin', dismissOutside);
    return () => {
      window.removeEventListener('keydown', handleEscape);
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('focusin', dismissOutside);
    };
  }, [visible, pinned, close]);

  const open = (event: MouseEvent<HTMLButtonElement>) => {
    setMode('open');
    if (event.detail === 0) {
      window.requestAnimationFrame(() => {
        panel.current?.querySelector<HTMLAnchorElement>('nav a')?.focus();
      });
    }
  };

  return (
    <>
      <header className="site-nav">
        <a className="brand" href="#top" aria-label="返回首页"><span className="brand-mark"><PiCpu aria-hidden="true" /></span><span><strong>谭哲文</strong><small>ZHEWEN TAN</small></span></a>
        <nav className="top-nav" aria-label="主要导航">
          {navigationItems.slice(1, -1).map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </nav>
        <div className="nav-actions">
          <button ref={toggle} className="nav-toggle" type="button" aria-controls="side-navigation" aria-expanded={visible} onClick={visible ? close : open}><PiSidebarSimpleBold aria-hidden="true" />导航</button>
          <a className="nav-contact" href="#contact"><PiEnvelope aria-hidden="true" />联系我</a>
        </div>
      </header>

      <div className={`side-nav-shell${visible ? ' is-visible' : ''}`} onPointerLeave={() => {
        if (mode === 'preview' && !panel.current?.contains(document.activeElement)) setMode('closed');
      }}>
        <button className="side-nav-edge" type="button" aria-label="展开页面导航" tabIndex={-1} onClick={open} onPointerEnter={event => {
          if (event.pointerType === 'mouse' && !visible) setMode('preview');
        }}><PiListBold aria-hidden="true" /></button>
        <aside ref={panel} id="side-navigation" className="side-nav-panel" aria-label="页面导航" inert={!visible}>
          <div className="side-nav-head">
            <div><span>NAVIGATION</span><strong>页面导航</strong></div>
            <div>
              <button className="side-nav-pin" type="button" aria-label={pinned ? '取消固定导航' : '固定导航'} aria-pressed={pinned} onClick={() => {
                setPinned(!pinned);
                savePin(!pinned);
                setMode('open');
              }}>{pinned ? <PiPushPinSlashBold aria-hidden="true" /> : <PiPushPinBold aria-hidden="true" />}</button>
              <button type="button" aria-label="收起导航" onClick={close}><PiXBold aria-hidden="true" /></button>
            </div>
          </div>
          <nav>{navigationItems.map((item, index) => {
            const Icon = item.icon;
            return <a href={item.href} key={item.href} onClick={() => setMode('closed')}>
              <span>{String(index + 1).padStart(2, '0')}</span><Icon aria-hidden="true" />
              <span><strong>{item.label}</strong><small>{item.english}</small></span>
            </a>;
          })}</nav>
          <p><span />固定导航后，页面会为目录留出空间。</p>
        </aside>
      </div>
      <button className={`side-nav-backdrop${visible ? ' is-visible' : ''}`} type="button" aria-label="关闭导航" tabIndex={-1} inert={!visible} onClick={close} />
    </>
  );
}
