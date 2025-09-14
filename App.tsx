import React, { useState } from 'react';
import { Alert } from 'react-native';
import { StudentReportsView } from './components/StudentReportsView';
import { removeCache } from './storage/cacheUtils';
import { loadData, loadCachedData } from './storage/dataManager';

interface Student {
  id: string;
  name: string;
  average: number;
  grade: string;
  pass: boolean;
}

export default function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState(false);
  const [dataSource, setDataSource] = useState<'cache' | 'network'>('cache');

  // Load data with offline-first approach
  const handleFetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await loadData(isOffline);
      
      setStudents(result.students);
      setDataSource(result.source);
      Alert.alert('Data Loaded', result.message);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load data';
      setError(errorMessage);
      Alert.alert('Error', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Load only cached data
  const handleLoadCache = async () => {
    try {
      const result = await loadCachedData();
      
      setStudents(result.students);
      setDataSource('cache');
      Alert.alert('Cache Loaded', result.message);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'No cached data available';
      setError(errorMessage);
      Alert.alert('No Cache', errorMessage);
    }
  };

  // Toggle offline mode
  const toggleOfflineMode = () => {
    setIsOffline(!isOffline);
    Alert.alert(
      'Offline Mode', 
      !isOffline ? 'App is now in offline mode' : 'App is now online',
      [{ text: 'OK' }]
    );
  };

  // Clear displayed data
  const clearDisplay = () => {
    setStudents([]);
    setError(null);
    setDataSource('cache');
  };

  // Clear all storage
  const clearStorage = async () => {
    try {
      await removeCache('student_reports');
      setStudents([]);
      Alert.alert('Success', 'All storage cleared successfully!');
    } catch (err) {
      Alert.alert('Error', 'Failed to clear storage');
    }
  };

  return (
    <StudentReportsView
      students={students}
      loading={loading}
      error={error}
      isOffline={isOffline}
      dataSource={dataSource}
      onFetchData={handleFetchData}
      onLoadCache={handleLoadCache}
      onToggleOffline={toggleOfflineMode}
      onClearDisplay={clearDisplay}
      onClearStorage={clearStorage}
    />
  );
}
