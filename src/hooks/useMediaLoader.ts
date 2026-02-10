import { useState, useEffect, useRef, useCallback } from "react";

const CACHE_KEY = "portfolio_loaded_media";
const CACHE_EXPIRY = 7 * 24 * 60 * 60 * 1000; // 7 days

interface CacheEntry {
  urls: string[];
  timestamp: number;
}

function getCache(): Set<string> {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return new Set();
    const entry: CacheEntry = JSON.parse(raw);
    if (Date.now() - entry.timestamp > CACHE_EXPIRY) {
      localStorage.removeItem(CACHE_KEY);
      return new Set();
    }
    return new Set(entry.urls);
  } catch {
    return new Set();
  }
}

function addToCache(url: string) {
  try {
    const cache = getCache();
    cache.add(url);
    const entry: CacheEntry = {
      urls: Array.from(cache).slice(-500),
      timestamp: Date.now(),
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {
    // storage full — ignore
  }
}

export function useImageLazy(src: string) {
  const cache = useRef(getCache());
  const alreadyCached = cache.current.has(src);
  // Once loaded, NEVER go back to false
  const [loaded, setLoaded] = useState(alreadyCached);
  const [shouldRender, setShouldRender] = useState(alreadyCached);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // If already cached, skip observer entirely
    if (alreadyCached) {
      setShouldRender(true);
      return;
    }

    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" } // start loading 400px before visible
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [alreadyCached]);

  const onLoad = useCallback(() => {
    setLoaded(true);
    addToCache(src);
  }, [src]);

  // shouldRender: true once in view OR cached — never resets
  // loaded: true once img fires onLoad — never resets
  return { ref, shouldRender, loaded, onLoad };
}
