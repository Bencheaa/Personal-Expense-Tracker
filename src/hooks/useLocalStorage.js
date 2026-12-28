import { useCallback, useEffect, useRef } from 'react';
import { readJson, writeJson } from '../services/storageService.js';

/**
 * Writes JSON values to one localStorage key and reports changes that other
 * tabs make to the same key.
 */
export default function useLocalStorage(key, onExternalChange) {
  const onExternalChangeRef = useRef(onExternalChange);

  useEffect(() => {
    onExternalChangeRef.current = onExternalChange;
  });

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.storageArea !== window.localStorage) {
        return;
      }
      if (event.key !== null && event.key !== key) {
        return;
      }

      onExternalChangeRef.current?.(readJson(key));
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key]);

  return useCallback((value) => writeJson(key, value), [key]);
}
