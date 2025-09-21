import { useState, useEffect } from 'react';

/**
 * Custom hook for localStorage management
 * @param {string} key - The localStorage key
 * @param {any} defaultValue - Default value if key doesn't exist
 * @returns {[any, Function]} Current value and setter function
 */
export const useLocalStorage = (key, defaultValue) => {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return defaultValue;
    }
  });

  const setStoredValue = (newValue) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = newValue instanceof Function ? newValue(value) : newValue;
      
      setValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [value, setStoredValue];
};

/**
 * Hook for managing anime data specifically
 * @param {Object} initialData - Initial anime data
 * @returns {[Object, Function]} Current data and update function
 */
export const useAnimeData = (initialData) => {
  const [data, setData] = useLocalStorage('myAnimeShelf_v1', initialData);

  const updateData = (updateFunction) => {
    setData(prevData => {
      const newData = updateFunction(prevData);
      return {
        ...newData,
        lastUpdated: new Date().toISOString(),
      };
    });
  };

  return [data, updateData];
};

/**
 * Hook for debouncing values (useful for search)
 * @param {any} value - The value to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {any} Debounced value
 */
export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};