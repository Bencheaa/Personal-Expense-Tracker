import { useCallback, useEffect, useRef, useState } from 'react';
import { readJson, writeJson } from '../services/storageService.js';

export default function useLocalStorage(key, initialValue) {
  const initialValueRef = useRef(initialValue);
  const valueRef = useRef(initialValue);
  const [state, setState] = useState({
    value: initialValue,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    const result = readJson(key);
    const value =
      result.error || !result.exists ? initialValueRef.current : result.value;
    valueRef.current = value;
    setState({ value, isLoading: false, error: result.error });
  }, [key]);

  const setValue = useCallback(
    (nextValueOrUpdater) => {
      const value =
        typeof nextValueOrUpdater === 'function'
          ? nextValueOrUpdater(valueRef.current)
          : nextValueOrUpdater;
      valueRef.current = value;

      const result = writeJson(key, value);
      setState({ value, isLoading: false, error: result.error });
      return result;
    },
    [key],
  );

  return { ...state, setValue };
}
