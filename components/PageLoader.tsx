'use client';

import { useEffect, useMemo, useState } from 'react';

type PageLoaderProps = {
  preload: string[];
  /** Max time to wait for images (ms). */
  timeoutMs?: number;
  children: React.ReactNode;
};

export default function PageLoader({
  preload,
  timeoutMs = 8000,
  children,
}: PageLoaderProps) {
  const [ready, setReady] = useState(false);
  const preloadList = useMemo(() => {
    // Deduplicate while preserving order
    const seen = new Set<string>();
    const out: string[] = [];
    for (const src of preload) {
      if (!src || seen.has(src)) continue;
      seen.add(src);
      out.push(src);
    }
    return out;
  }, [preload]);

  useEffect(() => {
    let cancelled = false;
    const start = Date.now();

    const markReady = () => {
      if (cancelled) return;
      setReady(true);
    };

    if (preloadList.length === 0) {
      markReady();
      return () => {
        cancelled = true;
      };
    }

    let remaining = preloadList.length;

    const onSettled = () => {
      remaining -= 1;
      if (remaining <= 0) {
        markReady();
      }
    };

    const timers: number[] = [];

    // Hard timeout fallback for static hosting / slow networks.
    timers.push(
      window.setTimeout(() => {
        if (Date.now() - start >= timeoutMs) {
          markReady();
        }
      }, timeoutMs)
    );

    for (const src of preloadList) {
      const img = new window.Image();
      img.decoding = 'async' as any;
      img.loading = 'eager';
      img.referrerPolicy = 'no-referrer';

      img.onload = () => onSettled();
      img.onerror = () => onSettled();

      // Trigger download
      img.src = src;
    }

    return () => {
      cancelled = true;
      for (const t of timers) window.clearTimeout(t);
    };
  }, [preloadList, timeoutMs]);

  if (!ready) {
    return (
      <div
        className="fixed inset-0 z-[1000] flex items-center justify-center bg-black text-white"
        aria-busy="true"
        aria-live="polite"
      >
        <div className="px-6 text-center">
          <div className="relative mx-auto h-16 w-16">
            <div
              aria-label="Loading"
              className="absolute left-1/2 top-1/2 h-15 w-15 -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border-4 border-white/20 border-t-(--primary-green)"
            />
            <div className="absolute left-1/2 top-1/2 z-10 h-20 w-15 -translate-x-1/2 -translate-y-1/2 rounded-full overflow-hidden">
              <img
                src="/rovebfavicon.png"
                alt=""
                className="h-full w-full object-cover"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

