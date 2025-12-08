import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Landmark } from '../types/landmark';
import { apiService, ApiLandmark } from '../services/api';
import { Alert } from 'react-native';

interface LandmarkContextType {
  landmarks: Landmark[];
  addLandmark: (landmark: Omit<Landmark, 'id' | 'createdAt'>) => Promise<void>;
  updateLandmark: (id: string, landmark: Partial<Landmark>) => Promise<void>;
  deleteLandmark: (id: string) => Promise<void>;
  selectedLandmark: Landmark | null;
  setSelectedLandmark: (landmark: Landmark | null) => void;
  isLoading: boolean;
  refreshLandmarks: () => Promise<void>;
}

const LandmarkContext = createContext<LandmarkContextType | undefined>(undefined);

// Helper function to convert API landmark to app landmark
const convertApiToLandmark = (apiLandmark: ApiLandmark): Landmark => {
  return {
    id: apiLandmark.id,
    title: apiLandmark.title,
    latitude: parseFloat(apiLandmark.lat),
    longitude: parseFloat(apiLandmark.lon),
    image: apiLandmark.image,
    createdAt: new Date().toISOString(),
  };
};

export const LandmarkProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [landmarks, setLandmarks] = useState<Landmark[]>([]);
  const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch landmarks from API on mount
  useEffect(() => {
    refreshLandmarks();
  }, []);

  const refreshLandmarks = async () => {
    setIsLoading(true);
    try {
      const apiLandmarks = await apiService.getLandmarks();
      const convertedLandmarks = apiLandmarks.map(convertApiToLandmark);
      setLandmarks(convertedLandmarks);
    } catch (error) {
      console.error('Failed to fetch landmarks:', error);
      Alert.alert('Error', 'Failed to load landmarks. Please check your internet connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const addLandmark = async (landmark: Omit<Landmark, 'id' | 'createdAt'>) => {
    try {
      setIsLoading(true);
      const response = await apiService.createLandmark({
        title: landmark.title,
        lat: landmark.latitude,
        lon: landmark.longitude,
        image: landmark.image,
      });

      // Refresh landmarks to get the newly created one
      await refreshLandmarks();
    } catch (error) {
      console.error('Failed to add landmark:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateLandmark = async (id: string, updatedData: Partial<Landmark>) => {
    try {
      setIsLoading(true);
      const currentLandmark = landmarks.find(l => l.id === id);
      if (!currentLandmark) {
        throw new Error('Landmark not found');
      }

      await apiService.updateLandmark({
        id,
        title: updatedData.title || currentLandmark.title,
        lat: updatedData.latitude || currentLandmark.latitude,
        lon: updatedData.longitude || currentLandmark.longitude,
        image: updatedData.image,
      });

      // Refresh landmarks to get updated data
      await refreshLandmarks();
    } catch (error) {
      console.error('Failed to update landmark:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteLandmark = async (id: string) => {
    try {
      setIsLoading(true);
      await apiService.deleteLandmark(id);
      
      // Remove from local state
      setLandmarks(landmarks.filter(landmark => landmark.id !== id));
      if (selectedLandmark?.id === id) {
        setSelectedLandmark(null);
      }
    } catch (error) {
      console.error('Failed to delete landmark:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LandmarkContext.Provider value={{
      landmarks,
      addLandmark,
      updateLandmark,
      deleteLandmark,
      selectedLandmark,
      setSelectedLandmark,
      isLoading,
      refreshLandmarks,
    }}>
      {children}
    </LandmarkContext.Provider>
  );
};

export const useLandmarks = () => {
  const context = useContext(LandmarkContext);
  if (context === undefined) {
    throw new Error('useLandmarks must be used within a LandmarkProvider');
  }
  return context;
};
