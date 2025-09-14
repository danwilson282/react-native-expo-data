import React from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import { styles } from '../styles';

interface Student {
  id: string;
  name: string;
  average: number;
  grade: string;
  pass: boolean;
}

interface StudentReportsViewProps {
  students: Student[];
  loading: boolean;
  error: string | null;
  isOffline: boolean;
  dataSource: 'cache' | 'network';
  onFetchData: () => void;
  onLoadCache: () => void;
  onToggleOffline: () => void;
  onClearDisplay: () => void;
  onClearStorage: () => void;
}

export const StudentReportsView: React.FC<StudentReportsViewProps> = ({
  students,
  loading,
  error,
  isOffline,
  dataSource,
  onFetchData,
  onLoadCache,
  onToggleOffline,
  onClearDisplay,
  onClearStorage,
}) => {
  const renderStudent = ({ item }: { item: Student }) => (
    <View style={styles.studentCard}>
      <Text style={styles.studentName}>{item.name}</Text>
      <Text style={styles.studentInfo}>Average: {item.average}% - Grade: {item.grade}</Text>
      <Text style={[styles.passStatus, { color: item.pass ? '#22c55e' : '#ef4444' }]}>
        {item.pass ? 'PASS' : 'FAIL'}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Reports</Text>
      
      {/* Offline Status Banner */}
      <View style={styles.offlineContainer}>
        <View style={styles.statusIndicator}>
          <View 
            style={[
              styles.indicator, 
              { backgroundColor: isOffline ? '#ef4444' : (dataSource === 'network' ? '#10b981' : '#f59e0b') }
            ]} 
          />
          <Text style={styles.statusText}>
            {isOffline ? 'Offline Mode' : (dataSource === 'network' ? 'Live Data' : 'Cached Data')}
          </Text>
        </View>
        <Pressable style={[styles.button, styles.offlineButton]} onPress={onToggleOffline}>
          <Text style={styles.buttonText}>
            {isOffline ? 'Go Online' : 'Go Offline'}
          </Text>
        </Pressable>
      </View>

      {/* Main Action Buttons */}
      <View style={styles.buttonContainer}>
        <Pressable 
          style={[
            styles.button, 
            styles.fetchButton, 
            (loading || isOffline) && styles.buttonDisabled
          ]}
          onPress={onFetchData}
          disabled={loading || isOffline}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Loading...' : 'Fetch Data'}
          </Text>
        </Pressable>

        <Pressable 
          style={[styles.button, styles.cacheButton]} 
          onPress={onLoadCache}
        >
          <Text style={styles.buttonText}>Load Cache</Text>
        </Pressable>
      </View>

      <View style={styles.buttonContainer}>
        <Pressable 
          style={[styles.button, styles.clearButton]} 
          onPress={onClearDisplay}
        >
          <Text style={styles.buttonText}>Clear Display</Text>
        </Pressable>

        <Pressable 
          style={[styles.button, styles.clearButton]} 
          onPress={onClearStorage}
        >
          <Text style={styles.buttonText}>Clear Storage</Text>
        </Pressable>
      </View>

      {/* Loading Indicator */}
      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Loading student reports...</Text>
        </View>
      )}

      {/* Error Message */}
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Failed to load data</Text>
          <Text style={styles.errorDetail}>{error}</Text>
        </View>
      )}

      {/* Results Count */}
      {students.length > 0 && (
        <Text style={styles.resultsText}>Found {students.length} students</Text>
      )}

      {/* Student List */}
      <FlatList
        data={students}
        renderItem={renderStudent}
        keyExtractor={(item) => item.id}
        style={styles.list}
      />
    </View>
  );
};
