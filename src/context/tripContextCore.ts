import { createContext, useContext } from "react";

export type TripContextValue = {
  savedSlugs: string[];
  compareSlugs: string[];
  isSaved: (slug: string) => boolean;
  isCompared: (slug: string) => boolean;
  toggleSave: (slug: string, name?: string) => void;
  toggleCompare: (slug: string, name?: string) => void;
  clearCompare: () => void;
  clearSaved: () => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  compareOpen: boolean;
  setCompareOpen: (open: boolean) => void;
  savedOpen: boolean;
  setSavedOpen: (open: boolean) => void;
  showToast: (message: string) => void;
};

export const TripContext = createContext<TripContextValue | null>(null);

export function useTrips() {
  const ctx = useContext(TripContext);
  if (!ctx) throw new Error("useTrips must be used inside TripProvider");
  return ctx;
}
