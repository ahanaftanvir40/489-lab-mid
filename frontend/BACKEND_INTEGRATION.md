# Backend Integration Guide

This document outlines the REST API endpoints needed and how to integrate them with the current UI.

## Required REST API Endpoints

### 1. Get All Landmarks
```
GET /api/landmarks
Response: Array of Landmark objects
```

### 2. Get Single Landmark
```
GET /api/landmarks/:id
Response: Single Landmark object
```

### 3. Create Landmark
```
POST /api/landmarks
Body: {
  title: string,
  latitude: number,
  longitude: number,
  description?: string,
  image: File or base64 string
}
Response: Created Landmark object
```

### 4. Update Landmark
```
PUT /api/landmarks/:id
Body: Partial Landmark data
Response: Updated Landmark object
```

### 5. Delete Landmark
```
DELETE /api/landmarks/:id
Response: Success message
```

## Integration Points in Code

### LandmarkContext.tsx
Replace mock data and local state with API calls:

```typescript
// Current: Local state
const [landmarks, setLandmarks] = useState<Landmark[]>(mockLandmarks);

// Future: Fetch from API
useEffect(() => {
  fetchLandmarksFromAPI();
}, []);

const fetchLandmarksFromAPI = async () => {
  try {
    const response = await fetch('http://your-api.com/api/landmarks');
    const data = await response.json();
    setLandmarks(data);
  } catch (error) {
    console.error('Failed to fetch landmarks:', error);
  }
};
```

### Add Landmark (new-entry.tsx)
```typescript
const handleSubmit = async () => {
  // Prepare form data with image
  const formData = new FormData();
  formData.append('title', title);
  formData.append('latitude', latitude);
  formData.append('longitude', longitude);
  formData.append('description', description);
  formData.append('image', {
    uri: imageUri,
    name: 'landmark.jpg',
    type: 'image/jpeg'
  });

  try {
    const response = await fetch('http://your-api.com/api/landmarks', {
      method: 'POST',
      body: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    const newLandmark = await response.json();
    // Update local state or refetch
  } catch (error) {
    Alert.alert('Error', 'Failed to create landmark');
  }
};
```

### Update Landmark
```typescript
const handleUpdate = async (id: string, data: Partial<Landmark>) => {
  try {
    const response = await fetch(`http://your-api.com/api/landmarks/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    const updated = await response.json();
    // Update local state
  } catch (error) {
    Alert.alert('Error', 'Failed to update landmark');
  }
};
```

### Delete Landmark
```typescript
const handleDelete = async (id: string) => {
  try {
    await fetch(`http://your-api.com/api/landmarks/${id}`, {
      method: 'DELETE',
    });
    
    // Remove from local state
    setLandmarks(landmarks.filter(l => l.id !== id));
  } catch (error) {
    Alert.alert('Error', 'Failed to delete landmark');
  }
};
```

## Image Handling

### Resize Before Upload
Install `expo-image-manipulator`:
```bash
npm install expo-image-manipulator
```

Update utils/helpers.ts:
```typescript
import * as ImageManipulator from 'expo-image-manipulator';

export const resizeImage = async (uri: string): Promise<string> => {
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: 800, height: 600 } }],
    { compress: 0.8, format: ImageManipulator.SaveFormat.JPEG }
  );
  return result.uri;
};
```

Use in new-entry.tsx:
```typescript
const handleSubmit = async () => {
  // Resize image before upload
  const resizedUri = await resizeImage(imageUri);
  // Then upload resizedUri
};
```

## Environment Configuration

Create `.env` file:
```
API_BASE_URL=http://your-backend-api.com
API_TIMEOUT=10000
```

Install `react-native-dotenv`:
```bash
npm install react-native-dotenv
```

Create api service (`services/api.ts`):
```typescript
import { API_BASE_URL } from '@env';

export const api = {
  baseUrl: API_BASE_URL,
  
  async get(endpoint: string) {
    const response = await fetch(`${this.baseUrl}${endpoint}`);
    return response.json();
  },
  
  async post(endpoint: string, data: any) {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },
  
  async put(endpoint: string, data: any) {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },
  
  async delete(endpoint: string) {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'DELETE',
    });
    return response.json();
  },
};
```

## Error Handling

Add proper error handling throughout:

```typescript
try {
  const data = await api.get('/landmarks');
  setLandmarks(data);
} catch (error) {
  if (error.message === 'Network request failed') {
    Alert.alert('Network Error', 'Please check your internet connection');
  } else {
    Alert.alert('Error', 'Failed to load landmarks');
  }
}
```

## Loading States

Add loading indicators:

```typescript
const [isLoading, setIsLoading] = useState(false);

const fetchLandmarks = async () => {
  setIsLoading(true);
  try {
    const data = await api.get('/landmarks');
    setLandmarks(data);
  } catch (error) {
    // Handle error
  } finally {
    setIsLoading(false);
  }
};

// In render
{isLoading ? (
  <ActivityIndicator size="large" color="#2563eb" />
) : (
  <FlatList data={landmarks} ... />
)}
```

## Success Feedback

Use Snackbar instead of Alert for success messages:

Install:
```bash
npm install react-native-paper
```

Usage:
```typescript
import { Snackbar } from 'react-native-paper';

const [visible, setVisible] = useState(false);
const [message, setMessage] = useState('');

const showSnackbar = (msg: string) => {
  setMessage(msg);
  setVisible(true);
};

// After successful operation
showSnackbar('Landmark added successfully!');

// In render
<Snackbar
  visible={visible}
  onDismiss={() => setVisible(false)}
  duration={3000}
>
  {message}
</Snackbar>
```

## Offline Support (Optional)

For offline capability, use AsyncStorage to cache landmarks:

```bash
npm install @react-native-async-storage/async-storage
```

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

const cacheLandmarks = async (landmarks: Landmark[]) => {
  await AsyncStorage.setItem('landmarks', JSON.stringify(landmarks));
};

const loadCachedLandmarks = async () => {
  const cached = await AsyncStorage.getItem('landmarks');
  return cached ? JSON.parse(cached) : [];
};
```

## Authentication (If Required)

If your backend requires authentication:

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

// Store token
await AsyncStorage.setItem('auth_token', token);

// Add to API calls
const token = await AsyncStorage.getItem('auth_token');
const response = await fetch(url, {
  headers: {
    'Authorization': `Bearer ${token}`,
  },
});
```

## Next Steps

1. ✅ UI is complete and functional with mock data
2. ⏳ Set up backend REST API with endpoints above
3. ⏳ Replace mock data fetching with real API calls
4. ⏳ Implement image resizing before upload
5. ⏳ Add loading states and error handling
6. ⏳ Test with real data
7. ⏳ Add offline support (optional)
8. ⏳ Deploy backend and update API base URL
9. ⏳ Build and test on physical devices
10. ⏳ Submit to app stores (optional)

## Testing Checklist

- [ ] Fetch landmarks from API on app start
- [ ] Create new landmark with image upload
- [ ] Update existing landmark
- [ ] Delete landmark with confirmation
- [ ] Handle network errors gracefully
- [ ] Show loading states during API calls
- [ ] Display success/error messages
- [ ] Image resize works correctly (800x600)
- [ ] GPS detection works on device
- [ ] Form validation prevents invalid data
- [ ] Swipe actions work smoothly
- [ ] Bottom sheet opens/closes correctly
- [ ] Map markers clickable and accurate
- [ ] Tab navigation works properly
