'use client';

import { useState } from 'react';
import { Link2, Mail, Share2 } from 'lucide-react';

const buttonClass = 'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-accent hover:text-accent';

export function ShareButtons() {
  const [status, setStatus] = useState('');

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus('Link copied.');
    } catch {
      setStatus('Copy the link from your address bar.');
    }
  }

  async function sharePage() {
    if (!navigator.share) {
      await copyLink();
      return;
    }
    try {
      await navigator.share({ title: document.title, url: window.location.href });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) await copyLink();
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className={buttonClass} aria-label="Copy page link" onClick={copyLink}>
        <Link2 size={16} />
      </button>
      <button type="button" className={buttonClass} aria-label="Share by email"
        onClick={() => { window.location.href = `mailto:?subject=${encodeURIComponent(document.title)}&body=${encodeURIComponent(window.location.href)}`; }}>
        <Mail size={16} />
      </button>
      <button type="button" className={buttonClass} aria-label="Share page" onClick={sharePage}>
        <Share2 size={16} />
      </button>
      {status && <span role="status" className="text-sm text-foreground">{status}</span>}
    </div>
  );
}
