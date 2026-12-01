"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type EnquiryItem = {
  slug: string;
  name: string;
  category: string;
};

type Ctx = {
  items: EnquiryItem[];
  count: number;
  has: (slug: string) => boolean;
  add: (item: EnquiryItem) => void;
  remove: (slug: string) => void;
  clear: () => void;
  ready: boolean;
};

const STORAGE_KEY = "kapssn.enquiry.v1";
const EVENT = "kapssn:enquiry";

/* Module-level store: SSR-safe and sync-readable, so we don't need an
   effect to copy localStorage into state. */
let cache: EnquiryItem[] = [];
let hydrated = false;
const listeners = new Set<() => void>();

function readStorage(): EnquiryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter(isEnquiryItem) : [];
  } catch {
    return [];
  }
}

function writeStorage(next: EnquiryItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* ignore quota / private-mode errors */
  }
}

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(fn: () => void): () => void {
  if (!hydrated && typeof window !== "undefined") {
    cache = readStorage();
    hydrated = true;
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      cache = readStorage();
      emit();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener(EVENT, emit);
  }
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

const EMPTY: EnquiryItem[] = [];
function getSnapshot(): EnquiryItem[] {
  return cache;
}
function getServerSnapshot(): EnquiryItem[] {
  return EMPTY;
}

function mutate(fn: (prev: EnquiryItem[]) => EnquiryItem[]) {
  const next = fn(cache);
  if (next === cache) return;
  cache = next;
  writeStorage(next);
  emit();
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(EVENT));
  }
}

const EnquiryCtx = createContext<Ctx | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const add = useCallback((item: EnquiryItem) => {
    mutate((prev) => (prev.some((p) => p.slug === item.slug) ? prev : [...prev, item]));
  }, []);
  const remove = useCallback((slug: string) => {
    mutate((prev) => prev.filter((p) => p.slug !== slug));
  }, []);
  const clear = useCallback(() => mutate(() => []), []);
  const has = useCallback((slug: string) => items.some((p) => p.slug === slug), [items]);

  const value = useMemo<Ctx>(
    () => ({ items, count: items.length, add, remove, clear, has, ready: hydrated }),
    [items, add, remove, clear, has],
  );

  return <EnquiryCtx.Provider value={value}>{children}</EnquiryCtx.Provider>;
}

export function useEnquiry(): Ctx {
  const ctx = useContext(EnquiryCtx);
  if (!ctx) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return ctx;
}

function isEnquiryItem(v: unknown): v is EnquiryItem {
  if (!v || typeof v !== "object") return false;
  const o = v as Record<string, unknown>;
  return typeof o.slug === "string" && typeof o.name === "string" && typeof o.category === "string";
}
