'use client';

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { Store } from '@/types';

interface StoreContextValue {
  stores: Store[];
  currentStore: Store | null;
  setCurrentStore: (store: Store) => void;
  loading: boolean;
  refetch: () => Promise<void>;
}

const StoreContext = createContext<StoreContextValue>({
  stores: [],
  currentStore: null,
  setCurrentStore: () => {},
  loading: true,
  refetch: async () => {},
});

export function useStoreContext() {
  return useContext(StoreContext);
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [stores, setStores] = useState<Store[]>([]);
  const [currentStore, setCurrentStoreState] = useState<Store | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchStores = useCallback(async () => {
    try {
      const res = await fetch('/api/stores');
      const json = await res.json();
      if (json.data) {
        setStores(json.data);
        const savedStoreId = localStorage.getItem('shopwire_current_store');
        const saved = json.data.find((s: Store) => s.id === savedStoreId);
        if (saved) {
          setCurrentStoreState(saved);
        } else if (json.data.length > 0) {
          setCurrentStoreState(json.data[0]);
          localStorage.setItem('shopwire_current_store', json.data[0].id);
        }
      }
    } catch {
      // Failed to fetch
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStores();
  }, [fetchStores]);

  const setCurrentStore = useCallback((store: Store) => {
    setCurrentStoreState(store);
    localStorage.setItem('shopwire_current_store', store.id);
  }, []);

  return (
    <StoreContext.Provider value={{ stores, currentStore, setCurrentStore, loading, refetch: fetchStores }}>
      {children}
    </StoreContext.Provider>
  );
}
