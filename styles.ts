import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Main Container
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 16,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    color: '#1e40af',
  },

  // Offline Status
  offlineContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  indicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },

  // Button Styles
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  button: {
    flex: 1,
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  fetchButton: {
    backgroundColor: '#10b981', // Green for fetch
  },
  cacheButton: {
    backgroundColor: '#f59e0b', // Orange for cache operations
  },
  clearButton: {
    backgroundColor: '#6b7280', // Gray for clear operations
  },
  offlineButton: {
    backgroundColor: '#ef4444', // Red for offline toggle
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },

  // Loading States
  loadingContainer: {
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6b7280',
  },

  // Error Display
  errorContainer: {
    backgroundColor: '#fef2f2', // Light red background
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#ef4444', // Red accent
  },
  errorText: {
    color: '#dc2626',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  errorDetail: {
    color: '#dc2626',
    fontSize: 14,
    lineHeight: 20,
  },

  // Results Display
  resultsText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#374151',
    marginBottom: 16,
    fontWeight: '600',
  },

  // List Styles
  list: {
    flex: 1,
  },
  studentCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  studentName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  studentInfo: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 4,
    lineHeight: 22,
  },
  passStatus: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});