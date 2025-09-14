/**
 * Fetches data with retry logic and exponential backoff
 * Handles mobile network challenges like poor cellular connections,
 * network timeouts, and connectivity loss
 */
export const fetchWithRetry = async (url: string, retries = 3): Promise<Response> => {
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url);
        if (response.ok) return response;
      } catch (error) {
        if (i === retries - 1) throw error;
        // Wait with exponential backoff: 1s, 2s, 4s
        await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, i)));
      }
    }
    throw new Error('Network error. Please check your connection and try again.');
  };