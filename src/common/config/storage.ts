import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Small async key-value adapter that hides the platform storage
 * implementation (localStorage on web, AsyncStorage on native).
 */
export const storage = {
  getItem: async <T = string>(key: string): Promise<T | null> => {
    const raw = await AsyncStorage.getItem(key);
    if (raw === null) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return raw as unknown as T;
    }
  },
  setItem: (key: string, value: unknown): Promise<void> =>
    AsyncStorage.setItem(key, JSON.stringify(value)),
  removeItem: (key: string): Promise<void> => AsyncStorage.removeItem(key),
};
