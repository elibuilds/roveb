'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';

type PageLoaderProps = {
  preload: string[];
  /** Max time to wait for images (ms). The page is revealed after this even if images are still loading. */
  timeoutMs?: number;
  children?: React.ReactNode;
};

export default function PageLoader({
  preload,
  timeoutMs = 3000,
  children,
}: PageLoaderProps) {
  const [ready, setReady] = useState(false);
  const preloadList = useMemo(() => [...new Set(preload.filter(Boolean))], [preload]);

  useEffect(() => {
    let cancelled = false;
    const markReady = () => {
      if (!cancelled) setReady(true);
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
      if (remaining <= 0) markReady();
    };

    // Hard cap so slow networks never wait longer than timeoutMs.
    const timer = window.setTimeout(markReady, timeoutMs);

    for (const src of preloadList) {
      const img = new window.Image();
      img.decoding = 'async';
      img.onload = onSettled;
      img.onerror = onSettled;
      img.src = src;
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [preloadList, timeoutMs]);

  if (!ready) {
    return (
      <div
        data-page-loader
        className="fixed inset-0 z-[1000] flex items-center justify-center bg-black text-white"
        role="status"
        aria-busy="true"
        aria-live="polite"
      >
        {/* The loader is in the server-rendered HTML; without JavaScript it
            would never be dismissed, so hide it in that case. */}
        <noscript>
          <style>{'[data-page-loader]{display:none!important}'}</style>
        </noscript>
        <span className="sr-only">Loading</span>
        <div className="px-6 text-center">
          <div className="relative mx-auto h-16 w-16">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-15 w-15 -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border-4 border-white/20 border-t-(--primary-green)"
            />
            <div className="absolute left-1/2 top-1/2 z-10 h-20 w-15 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full">
              <Image
                src="/rovebfavicon.png"
                alt=""
                fill
                sizes="60px"
                className="object-cover"
                draggable={false}
                preload
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
