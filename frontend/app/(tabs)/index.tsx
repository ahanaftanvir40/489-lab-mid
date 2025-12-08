import React, { useRef, useMemo, useCallback, useState } from 'react';
import { View, StyleSheet, Text, Image, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { useLandmarks } from '../../context/LandmarkContext';
import { Landmark } from '../../types/landmark';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function Overview() {
  const { landmarks, deleteLandmark, setSelectedLandmark, selectedLandmark, isLoading } = useLandmarks();
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [activeMarker, setActiveMarker] = useState<Landmark | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Bangladesh center coordinates
  const BANGLADESH_CENTER = {
    latitude: 23.6850,
    longitude: 90.3563,
    latitudeDelta: 5,
    longitudeDelta: 5,
  };

  const snapPoints = useMemo(() => ['25%', '40%'], []);

  const handleMarkerPress = useCallback((landmark: Landmark) => {
    setActiveMarker(landmark);
    setSelectedLandmark(landmark);
    bottomSheetRef.current?.expand();
  }, [setSelectedLandmark]);

  const handleSheetClose = useCallback(() => {
    setActiveMarker(null);
    setSelectedLandmark(null);
  }, [setSelectedLandmark]);

  const handleDelete = useCallback(() => {
    if (activeMarker) {
      Alert.alert(
        'Delete Landmark',
        `Are you sure you want to delete "${activeMarker.title}"?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: async () => {
              setIsDeleting(true);
              try {
                await deleteLandmark(activeMarker.id);
                bottomSheetRef.current?.close();
                Alert.alert('Success', 'Landmark deleted successfully');
              } catch (error) {
                Alert.alert('Error', 'Failed to delete landmark. Please try again.');
              } finally {
                setIsDeleting(false);
              }
            },
          },
        ]
      );
    }
  }, [activeMarker, deleteLandmark]);

  const handleEdit = useCallback(() => {
    if (activeMarker) {
      // Close the bottom sheet
      bottomSheetRef.current?.close();
      // Navigate to the new-entry tab (the form will auto-populate with selectedLandmark)
      router.push('/(tabs)/new-entry');
    }
  }, [activeMarker]);

  // Custom map style for night/styled theme
  const customMapStyle = [
    {
      featureType: 'all',
      elementType: 'geometry',
      stylers: [{ color: '#242f3e' }],
    },
    {
      featureType: 'all',
      elementType: 'labels.text.stroke',
      stylers: [{ lightness: -80 }],
    },
    {
      featureType: 'administrative',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#746855' }],
    },
    {
      featureType: 'poi',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#d59563' }],
    },
    {
      featureType: 'water',
      elementType: 'geometry',
      stylers: [{ color: '#17263c' }],
    },
  ];

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={BANGLADESH_CENTER}
        provider={PROVIDER_DEFAULT}
        customMapStyle={customMapStyle}
      >
        {landmarks.map((landmark) => (
          <Marker
            key={landmark.id}
            coordinate={{
              latitude: landmark.latitude,
              longitude: landmark.longitude,
            }}
            onPress={() => handleMarkerPress(landmark)}
            pinColor="#2563eb"
          >
            <View style={styles.markerContainer}>
              <MaterialIcons name="place" size={40} color="#ef4444" />
            </View>
          </Marker>
        ))}
      </MapView>

      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose={true}
        onClose={handleSheetClose}
        backgroundStyle={styles.bottomSheetBackground}
        handleIndicatorStyle={styles.handleIndicator}
      >
        <BottomSheetView style={styles.bottomSheetContent}>
          {activeMarker && (
            <>
              <Text style={styles.sheetTitle}>{activeMarker.title}</Text>
              
              {activeMarker.image && (
                <Image
                  source={{ uri: activeMarker.image }}
                  style={styles.sheetImage}
                  resizeMode="cover"
                />
              )}

              <View style={styles.locationInfo}>
                <MaterialIcons name="location-on" size={16} color="#6b7280" />
                <Text style={styles.coordinates}>
                  {activeMarker.latitude.toFixed(4)}°N, {activeMarker.longitude.toFixed(4)}°E
                </Text>
              </View>

              {activeMarker.description && (
                <Text style={styles.description}>{activeMarker.description}</Text>
              )}

              <View style={styles.actionButtons}>
                <TouchableOpacity
                  style={[styles.button, styles.editButton]}
                  onPress={handleEdit}
                >
                  <MaterialIcons name="edit" size={20} color="#ffffff" />
                  <Text style={styles.buttonText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.button, styles.deleteButton]}
                  onPress={handleDelete}
                >
                  <MaterialIcons name="delete" size={20} color="#ffffff" />
                  <Text style={styles.buttonText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </BottomSheetView>
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  markerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSheetBackground: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  handleIndicator: {
    backgroundColor: '#d1d5db',
    width: 40,
  },
  bottomSheetContent: {
    flex: 1,
    padding: 20,
  },
  sheetTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 12,
  },
  sheetImage: {
    width: '100%',
    height: 150,
    borderRadius: 12,
    marginBottom: 12,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  coordinates: {
    fontSize: 14,
    color: '#6b7280',
    marginLeft: 4,
  },
  description: {
    fontSize: 14,
    color: '#4b5563',
    marginBottom: 16,
    lineHeight: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    gap: 6,
  },
  editButton: {
    backgroundColor: '#2563eb',
  },
  deleteButton: {
    backgroundColor: '#ef4444',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

