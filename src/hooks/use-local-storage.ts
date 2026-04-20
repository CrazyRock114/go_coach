'use client';

import { useState, useEffect, useCallback } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [isLoaded, setIsLoaded] = useState(false);

  // 从 localStorage 读取初始值（仅客户端）
  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        setStoredValue(JSON.parse(item) as T);
      }
    } catch (error) {
      console.warn(`读取 localStorage key "${key}" 失败:`, error);
    }
    setIsLoaded(true);
  }, [key]);

  // 写入 localStorage
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    setStoredValue((prev) => {
      const valueToStore = value instanceof Function ? value(prev) : value;
      try {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      } catch (error) {
        console.warn(`写入 localStorage key "${key}" 失败:`, error);
      }
      return valueToStore;
    });
  }, [key]);

  return [storedValue, setValue, isLoaded] as const;
}
