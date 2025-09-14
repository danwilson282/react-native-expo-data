// Centralized storage keys with @ prefix for React Native best practices
export const STORAGE_KEYS = {
    CACHE: '@cache',
    STUDENTS: '@students'
  };
  
  // Namespaced key generator for cache endpoints
  export const getCacheKey = (endpoint: string): string => {
    return `${STORAGE_KEYS.CACHE}:${endpoint}`;
  };