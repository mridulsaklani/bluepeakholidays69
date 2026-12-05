import { useState, useEffect, useCallback, type ReactNode } from "react";
import { TripContext } from "./tripContextCore";

const SAVED_KEY = "kunzum_saved_trips_v1";

function readStoredSlugs(): string[] {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function TripProvider({ children }: { children: ReactNode }) {
  const [savedSlugs, setSavedSlugs] = useState<string[]>(readStoredSlugs);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(savedSlugs));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [savedSlugs]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(id);
  }, [toast]);

  // Global Cmd+K / Ctrl+K shortcut for search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  const isSaved = useCallback((slug: string) => savedSlugs.includes(slug), [savedSlugs]);
  const isCompared = useCallback((slug: string) => compareSlugs.includes(slug), [compareSlugs]);

  const toggleSave = useCallback(
    (slug: string, name?: string) => {
      setSavedSlugs((prev) => {
        const exists = prev.includes(slug);
        const next = exists ? prev.filter((s) => s !== slug) : [...prev, slug];
        showToast(
          exists
            ? `Removed ${name ?? "trip"} from saved`
            : `Saved ${name ?? "trip"} to your shortlist`
        );
        return next;
      });
    },
    [showToast]
  );

  const toggleCompare = useCallback(
    (slug: string, name?: string) => {
      setCompareSlugs((prev) => {
        const exists = prev.includes(slug);
        if (exists) {
          return prev.filter((s) => s !== slug);
        }
        if (prev.length >= 3) {
          showToast("You can compare up to 3 journeys at once");
          return prev;
        }
        showToast(`Added ${name ?? "trip"} to comparison`);
        return [...prev, slug];
      });
    },
    [showToast]
  );

  const clearCompare = useCallback(() => {
    setCompareSlugs([]);
    setCompareOpen(false);
  }, []);

  const clearSaved = useCallback(() => {
    setSavedSlugs([]);
    showToast("Cleared saved journeys");
  }, [showToast]);

  return (
    <TripContext.Provider
      value={{
        savedSlugs,
        compareSlugs,
        isSaved,
        isCompared,
        toggleSave,
        toggleCompare,
        clearCompare,
        clearSaved,
        searchOpen,
        setSearchOpen,
        compareOpen,
        setCompareOpen,
        savedOpen,
        setSavedOpen,
        showToast,
      }}
    >
      {children}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-7 left-1/2 -translate-x-1/2 z-[75] bg-slate-900 text-white border border-slate-700 px-5 py-2.5 rounded-full shadow-lift text-[13px] font-medium flex items-center gap-2.5 animate-fadeUp pointer-events-none"
        >
          <span className="w-2 h-2 rounded-full bg-gold-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </TripContext.Provider>
  );
}
