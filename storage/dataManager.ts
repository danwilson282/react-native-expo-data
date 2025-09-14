import { fetchWithRetry } from '../fetchUtils';
import { createCache, getCache } from './cacheUtils';

const API_URL = 'https://static-assets.codecademy.com/Courses/learn-react-native-v53/05-data/student_reports.json';

export interface DataResult {
  students: any[];
  source: 'cache' | 'network';
  message: string;
}

/**
 * Offline-first data loading pattern
 * 1. Load cached data immediately for instant responsiveness
 * 2. Attempt network request in background (only if online)
 * 3. Save fresh data for future offline access
 */
export const loadData = async (isOffline = false): Promise<DataResult> => {
  try {
    // First, try to load cached data
    const cachedData = await getCache('student_reports');
    
    // If we're in offline mode, only use cached data
    if (isOffline) {
      if (cachedData && cachedData.students) {
        return {
          students: cachedData.students,
          source: 'cache',
          message: `Offline mode: Loaded ${cachedData.students.length} cached reports`
        };
      } else {
        throw new Error('No cached data available in offline mode');
      }
    }
    
    // If we have cached data, return it immediately while fetching fresh data
    if (cachedData && cachedData.students) {
      try {
        // Attempt network request in background
        const response = await fetchWithRetry(API_URL);
        const freshData = await response.json();
        
        if (freshData.status === 'success' && freshData.data?.students) {
          // Save fresh data to cache
          await createCache('student_reports', freshData.data, 15);
          
          return {
            students: freshData.data.students,
            source: 'network',
            message: `Updated with ${freshData.data.students.length} fresh reports`
          };
        }
      } catch (networkError) {
        // Network failed, return cached data
        return {
          students: cachedData.students,
          source: 'cache',
          message: `Network unavailable: Using ${cachedData.students.length} cached reports`
        };
      }
      
      // If we get here, we have cached data but couldn't get fresh data
      return {
        students: cachedData.students,
        source: 'cache',
        message: `Loaded ${cachedData.students.length} cached reports`
      };
    }
    
    // No cached data available, must fetch from network (online only)
    const response = await fetchWithRetry(API_URL);
    const freshData = await response.json();
    
    if (freshData.status === 'success' && freshData.data?.students) {
      // Save fresh data to cache for future offline access
      await createCache('student_reports', freshData.data, 15);
      
      return {
        students: freshData.data.students,
        source: 'network',
        message: `Fetched ${freshData.data.students.length} fresh reports and cached them`
      };
    }
    
    throw new Error('Invalid API response format');
    
  } catch (error) {
    throw error;
  }
};

/**
 * Load only cached data
 */
export const loadCachedData = async (): Promise<DataResult> => {
  try {
    const cachedData = await getCache('student_reports');
    
    if (!cachedData || !cachedData.students) {
      throw new Error('No cached student reports found');
    }
    
    return {
      students: cachedData.students,
      source: 'cache',
      message: `Loaded ${cachedData.students.length} cached reports`
    };
    
  } catch (error) {
    throw error;
  }
};
