import { useState, useEffect, useRef, useCallback } from "react";

const CACHE_KEY = "portfolio_loaded_media";
const CACHE_EXPIRY = 24 * 60 * 60 * 1000; // 24 hours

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
      urls: Array.from(cache).slice(-200), // keep last 200
      timestamp: Date.now(),
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {
    // storage full — ignore
  }
}

export function useImageLazy(src: string) {
  const cache = useRef(getCache());
  const [loaded, setLoaded] = useState(cache.current.has(src));
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const onLoad = useCallback(() => {
    setLoaded(true);
    addToCache(src);
  }, [src]);

  return { ref, inView: inView || loaded, loaded, onLoad };
}

// Global progress tracker
let listeners: Array<(p: number) => void> = [];
let totalItems = 0;
let loadedItems = 0;

export function resetProgress(total: number) {
  totalItems = total;
  loadedItems = 0;
  listeners.forEach((fn) => fn(0));
}

export function incrementProgress() {
  loadedItems = Math.min(loadedItems + 1, totalItems);
  const pct = totalItems > 0 ? Math.round((loadedItems / totalItems) * 100) : 100;
  listeners.forEach((fn) => fn(pct));
}

export function useLoadingProgress() {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    listeners.push(setProgress);
    return () => {
      listeners = listeners.filter((fn) => fn !== setProgress);
    };
  }, []);

  return progress;
}
