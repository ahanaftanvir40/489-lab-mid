import React, { useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  Dimensions,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useLandmarks } from '../../context/LandmarkContext';
import { Landmark } from '../../types/landmark';
import { MaterialIcons } from '@expo/vector-icons';
import { Swipeable } from 'react-native-gesture-handler';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

export default function Records() {
  const { landmarks, deleteLandmark, isLoading, refreshLandmarks, setSelectedLandmark } = useLandmarks();

  const handleDelete = useCallback((landmark: Landmark) => {
    Alert.alert(
      'Delete Landmark',
      `Are you sure you want to delete "${landmark.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteLandmark(landmark.id);
              Alert.alert('Success', 'Landmark deleted successfully');
            } catch (error) {
              Alert.alert('Error', 'Failed to delete landmark. Please try again.');
            }
          },
        },
      ]
    );
  }, [deleteLandmark]);

  const handleEdit = useCallback((landmark: Landmark) => {
    setSelectedLandmark(landmark);
    router.push('/(tabs)/new-entry');
  }, [setSelectedLandmark]);

  const renderRightActions = (landmark: Landmark) => {
    return (
      <View style={styles.swipeActionsContainer}>
        <TouchableOpacity
          style={[styles.swipeAction, styles.editAction]}
          onPress={() => handleEdit(landmark)}
        >
          <MaterialIcons name="edit" size={24} color="#ffffff" />
          <Text style={styles.swipeActionText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.swipeAction, styles.deleteAction]}
          onPress={() => handleDelete(landmark)}
        >
          <MaterialIcons name="delete" size={24} color="#ffffff" />
          <Text style={styles.swipeActionText}>Delete</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderItem = ({ item }: { item: Landmark }) => {
    return (
      <Swipeable
        renderRightActions={() => renderRightActions(item)}
        overshootRight={false}
      >
        <View style={styles.card}>
          <Image
            source={{ uri: item.image }}
            style={styles.cardImage}
            resizeMode="cover"
          />
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            
            <View style={styles.locationContainer}>
              <MaterialIcons name="location-on" size={16} color="#6b7280" />
              <Text style={styles.locationText}>
                {item.latitude.toFixed(4)}°N, {item.longitude.toFixed(4)}°E
              </Text>
            </View>

            {item.description && (
              <Text style={styles.description} numberOfLines={2}>
                {item.description}
              </Text>
            )}

            <View style={styles.cardFooter}>
              <View style={styles.dateContainer}>
                <MaterialIcons name="access-time" size={14} color="#9ca3af" />
                <Text style={styles.dateText}>
                  {new Date(item.createdAt).toLocaleDateString()}
                </Text>
              </View>
              <Text style={styles.swipeHint}>Swipe left for actions</Text>
            </View>
          </View>
        </View>
      </Swipeable>
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      {isLoading ? (
        <>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={styles.emptyText}>Loading landmarks...</Text>
        </>
      ) : (
        <>
          <MaterialIcons name="location-off" size={64} color="#d1d5db" />
          <Text style={styles.emptyText}>No landmarks yet</Text>
          <Text style={styles.emptySubtext}>
            Add your first landmark using the New Entry tab
          </Text>
        </>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>
          {landmarks.length} {landmarks.length === 1 ? 'Landmark' : 'Landmarks'}
        </Text>
      </View>
      
      <FlatList
        data={landmarks}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={refreshLandmarks}
            colors={['#2563eb']}
            tintColor="#2563eb"
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  header: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 180,
  },
  cardContent: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationText: {
    fontSize: 14,
    color: '#6b7280',
    marginLeft: 4,
  },
  description: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    paddingTop: 12,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dateText: {
    fontSize: 12,
    color: '#9ca3af',
  },
  swipeHint: {
    fontSize: 11,
    color: '#9ca3af',
    fontStyle: 'italic',
  },
  swipeActionsContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  swipeAction: {
    width: 80,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  editAction: {
    backgroundColor: '#2563eb',
  },
  deleteAction: {
    backgroundColor: '#ef4444',
  },
  swipeActionText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#6b7280',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
});
