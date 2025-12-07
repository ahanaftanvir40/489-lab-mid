import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Landmark } from '../types/landmark';

interface LandmarkContextType {
  landmarks: Landmark[];
  addLandmark: (landmark: Omit<Landmark, 'id' | 'createdAt'>) => void;
  updateLandmark: (id: string, landmark: Partial<Landmark>) => void;
  deleteLandmark: (id: string) => void;
  selectedLandmark: Landmark | null;
  setSelectedLandmark: (landmark: Landmark | null) => void;
}

const LandmarkContext = createContext<LandmarkContextType | undefined>(undefined);

// Mock data for Bangladesh landmarks
const mockLandmarks: Landmark[] = [
  {
    id: '1',
    title: 'National Martyrs Memorial',
    latitude: 23.9106,
    longitude: 90.2656,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Jatiyo_Sriti_Soudho.JPG/800px-Jatiyo_Sriti_Soudho.JPG',
    description: 'National monument of Bangladesh',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Ahsan Manzil',
    latitude: 23.7086,
    longitude: 90.4058,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Ahsan_Manzil_Museum%2C_Dhaka_%281%29.jpg/800px-Ahsan_Manzil_Museum%2C_Dhaka_%281%29.jpg',
    description: 'Pink Palace in Old Dhaka',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Lalbagh Fort',
    latitude: 23.7187,
    longitude: 90.3876,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Lalbagh_Fort_Mosque.jpg/800px-Lalbagh_Fort_Mosque.jpg',
    description: 'Mughal fort complex',
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Shat Gombuj Mosque',
    latitude: 22.6869,
    longitude: 89.4434,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Sixty_Dome_Mosque%2C_Bagerhat.jpg/800px-Sixty_Dome_Mosque%2C_Bagerhat.jpg',
    description: 'UNESCO World Heritage Site',
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Cox\'s Bazar Beach',
    latitude: 21.4272,
    longitude: 92.0058,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Cox%27s_Bazar_Sea_Beach.jpg/800px-Cox%27s_Bazar_Sea_Beach.jpg',
    description: 'World\'s longest natural sea beach',
    createdAt: new Date().toISOString(),
  },
];

export const LandmarkProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [landmarks, setLandmarks] = useState<Landmark[]>(mockLandmarks);
  const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>(null);

  const addLandmark = (landmark: Omit<Landmark, 'id' | 'createdAt'>) => {
    const newLandmark: Landmark = {
      ...landmark,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setLandmarks([...landmarks, newLandmark]);
  };

  const updateLandmark = (id: string, updatedData: Partial<Landmark>) => {
    setLandmarks(landmarks.map(landmark => 
      landmark.id === id ? { ...landmark, ...updatedData } : landmark
    ));
  };

  const deleteLandmark = (id: string) => {
    setLandmarks(landmarks.filter(landmark => landmark.id !== id));
    if (selectedLandmark?.id === id) {
      setSelectedLandmark(null);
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
