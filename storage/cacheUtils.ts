import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from './keys';

export const createCache = async (key: string, data: any, minutes = 15) => {
  // Create cache entry object with data and expires properties
  const cacheEntry = {
    data,
    expires: Date.now() + (minutes * 60 * 1000)
  };
  
  // Store cache entry with organized cache prefix
  await AsyncStorage.setItem(`${STORAGE_KEYS.CACHE}:${key}`, JSON.stringify(cacheEntry));
};

export const getCache = async (key: string) => {
  const cached = await AsyncStorage.getItem(`${STORAGE_KEYS.CACHE}:${key}`);
  if (!cached) return null;
  
  const cachedData = JSON.parse(cached);
  
  // Check if current time is greater than expiration time
  if (Date.now() > cachedData.expires) {
    await AsyncStorage.removeItem(`${STORAGE_KEYS.CACHE}:${key}`);
    return null;
  }
  
  return cachedData.data;
};

export const removeCache = async (key: string) => {
  await AsyncStorage.removeItem(`${STORAGE_KEYS.CACHE}:${key}`);
};

export const clearAllCache = async () => {
  const keys = await AsyncStorage.getAllKeys();
  const cacheKeys = keys.filter(key => key.startsWith(STORAGE_KEYS.CACHE));
  await AsyncStorage.multiRemove(cacheKeys);
};