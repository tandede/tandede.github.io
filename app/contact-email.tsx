'use client';

import { useEffect, useRef, useState } from 'react';
import { PiCheckBold, PiCopySimpleBold, PiEnvelope } from 'react-icons/pi';

const email = 'zhewentan1@gmail.com';

export default function ContactEmail() {
  const address = useRef<HTMLElement>(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (!status) return;
    const timeout = window.setTimeout(() => setStatus(''), 3000);
    return () => window.clearTimeout(timeout);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('已复制');
    } catch {
      if (address.current) window.getSelection()?.selectAllChildren(address.current);
      setStatus('请手动复制');
    }
  }

  return <div className="contact-email">
    <a href={`mailto:${email}`}><PiEnvelope aria-hidden="true" /><strong ref={address}>{email}</strong></a>
    <button type="button" onClick={copy} aria-label="复制邮箱地址">
      {status === '已复制' ? <PiCheckBold aria-hidden="true" /> : <PiCopySimpleBold aria-hidden="true" />}
      <span aria-live="polite">{status || '复制'}</span>
    </button>
  </div>;
}
