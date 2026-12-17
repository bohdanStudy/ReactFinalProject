import { createContext, useContext } from "react";

export const SavedContext = createContext(null);
export const SavedItemsContext = createContext(null);

export function useSavedContext() {
  const context = useContext(SavedContext);

  if (context === null) {
    throw new Error("useSavedContext must be used within a SavedContext provider");
  }

  return context;
}

export function useSavedItemsContext() {
  const context = useContext(SavedItemsContext);

  if (context === null) {
    throw new Error("useSavedItemsContext must be used within a SavedItemsContext provider");
  }

  return context;
}
 