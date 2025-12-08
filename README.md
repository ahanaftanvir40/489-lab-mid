# Bangladesh Landmarks App 🗺️

A React Native mobile application for managing and visualizing landmark records in Bangladesh. Built with Expo and integrated with a REST API backend for real-time data management.

## 📱 App Summary

This application provides an interactive way to discover, manage, and visualize landmarks across Bangladesh. Users can view landmarks on an interactive map, browse through a detailed list, and add or edit landmark information with GPS detection and image upload capabilities.

The app features a modern UI with bottom tab navigation, swipe gestures, and a map-based interface centered on Bangladesh with custom styling and markers.

## ✨ Features

### 🗺️ Overview (Map View)
- Interactive map centered on Bangladesh (23.6850°N, 90.3563°E)
- Custom red markers for each landmark location
- Night mode/styled map theme for better visibility
- Tap markers to open bottom sheet with landmark details
- Quick edit and delete actions from bottom sheet
- Full-screen map experience

### 📋 Records (List View)
- Card-based layout displaying all landmarks
- Each card shows: title, image, coordinates, description, and creation date
- Pull-to-refresh functionality to sync with backend
- Swipe left on cards to reveal:
  - Edit action (blue button)
  - Delete action (red button)
- Empty state guidance when no landmarks exist
- Smooth scrolling with optimized performance

### ➕ New Entry (Form)
- Add new landmarks or edit existing ones
- Form fields:
  - Title (required)
  - Latitude and Longitude (required, with validation)
  - Description (optional)
  - Image (required - from gallery or camera)
- **"Detect GPS"** button for automatic location detection
- Image picker with two options:
  - Choose from photo gallery
  - Take photo with camera
- Real-time form validation
- Pre-populated fields when editing
- Dynamic button text: "Add Landmark" or "Update Landmark"

### 🔄 Backend Integration
- RESTful API integration with live backend
- Create, Read, Update, Delete (CRUD) operations
- Image upload support
- Real-time data synchronization
- Error handling with user-friendly messages
- Loading states during API calls

### 🎨 UI/UX Features
- Bottom tab navigation for easy access
- Material Design icons throughout
- Responsive design for various screen sizes
- Gesture support (swipe, tap, drag)
- Loading indicators for async operations
- Success/error alert dialogs
- Pull-to-refresh on list view

## 🚀 Setup Instructions

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Expo CLI**: `npm install -g expo-cli`
- **For Android**: Android Studio or Expo Go app
- **For iOS**: Xcode (Mac only) or Expo Go app

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ahanaftanvir40/489-lab-mid.git
   cd 489-lab-mid/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device/emulator**
   
   **Using Expo Go (Recommended for testing):**
   - Install Expo Go on your phone
   - Scan the QR code from the terminal
   
   **Using Android Emulator:**
   ```bash
   npm run android
   ```
   
   **Using iOS Simulator (Mac only):**
   ```bash
   npm run ios
   ```

### Permissions Required

The app will request the following permissions:

- **Location Access**: For GPS detection when adding landmarks
- **Camera**: To take photos of landmarks
- **Photo Library**: To select existing images

## 🏗️ Project Structure

```
frontend/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx           # Overview/Map screen
│   │   ├── records.tsx         # Records/List screen
│   │   ├── new-entry.tsx       # New Entry/Form screen
│   │   └── _layout.tsx         # Tab navigation layout
│   ├── _layout.tsx             # Root layout
│   └── index.tsx               # Entry point/redirect
├── context/
│   └── LandmarkContext.tsx     # Global state management
├── services/
│   └── api.ts                  # REST API service
├── types/
│   └── landmark.ts             # TypeScript interfaces
├── constants/
│   └── theme.ts                # Theme colors and constants
├── utils/
│   └── helpers.ts              # Utility functions
└── app.json                    # Expo configuration
```

## 🌐 API Integration

**Base URL**: `https://labs.anontech.info/cse489/t3/api.php`

### Endpoints Used

- **GET** `/api.php` - Retrieve all landmarks
- **POST** `/api.php` - Create new landmark (with image upload)
- **PUT** `/api.php` - Update existing landmark
- **DELETE** `/api.php?id={id}` - Delete landmark

### Data Format

```typescript
{
  id: string;
  title: string;
  latitude: number;
  longitude: number;
  image: string;
  description?: string;
  createdAt: string;
}
```

## ⚙️ Configuration

### Map Settings
- Center: Bangladesh (23.6850°N, 90.3563°E)
- Delta: 5 degrees (lat/lon)
- Style: Custom night mode theme

### Validation Rules
- **Latitude**: Must be between -90 and 90
- **Longitude**: Must be between -180 and 180
- **Title**: Required, non-empty string
- **Image**: Required on creation

## 🧪 Testing

1. **View Landmarks**: Launch app → Overview tab shows all landmarks on map
2. **Add Landmark**: New Entry tab → Fill form → Take/select photo → Submit
3. **Edit Landmark**: Tap marker or swipe card → Edit → Modify → Update
4. **Delete Landmark**: Swipe card left → Delete → Confirm
5. **Refresh Data**: Pull down on Records screen

## ⚠️ Known Limitations

### 1. Image Upload Size
- Large images may take time to upload on slow connections
- Images are uploaded as-is without client-side compression
- **Workaround**: Use photos with reasonable file sizes (< 5MB)

### 2. Offline Functionality
- App requires active internet connection for all operations
- No offline caching or queue for failed requests
- **Impact**: Cannot add/edit/delete landmarks without internet

### 3. GPS Accuracy
- GPS detection accuracy depends on device capabilities
- May not work properly in emulators
- Indoor locations may have reduced accuracy
- **Recommendation**: Test on physical devices outdoors

### 4. Map Provider Limitations
- Using default map provider (requires native modules)
- Custom OpenStreetMap tiles not implemented
- Limited customization options compared to web maps

### 5. Image Resizing
- Images are not automatically resized to 800×600 as specified
- No client-side image optimization implemented
- **Future Enhancement**: Add expo-image-manipulator for resizing

### 6. State Persistence
- Form state clears after successful submission
- No draft saving for incomplete forms
- Navigating away loses unsaved changes

### 7. Error Recovery
- Network failures require manual retry (pull-to-refresh)
- No automatic reconnection logic
- Failed image uploads don't have retry mechanism

### 8. Performance
- Large number of landmarks (>100) may impact map performance
- No pagination implemented for landmark list
- All images loaded at once in list view

### 9. Edit Mode Navigation
- After editing, must manually navigate back to view changes
- No direct "View on Map" button from edit screen

### 10. Validation Feedback
- Form validation only triggers on submit
- No real-time validation as user types
- Error messages shown via alerts only

## 🔧 Troubleshooting

### Maps Not Showing
```bash
# Reinstall maps package via Expo
npx expo install react-native-maps
# Clear cache and restart
npm start -- --clear
```

### GPS Not Working
- Enable location services on device
- Grant location permissions in app settings
- Test on physical device (emulator GPS is limited)

### Images Not Loading
- Check internet connection
- Verify image URLs in API response
- Pull to refresh to reload images

### Build Errors
```bash
# Clear node modules and reinstall
rm -rf node_modules
npm install
# Clear Expo cache
npx expo start --clear
```

## 📚 Dependencies

### Core
- `expo` - ~54.0.27
- `react-native` - 0.81.5
- `react` - 19.1.0

### Navigation & Routing
- `expo-router` - ~6.0.17
- `@react-navigation/bottom-tabs` - ^7.4.0
- `@react-navigation/native` - ^7.1.8

### Maps & Location
- `react-native-maps` - Compatible with Expo SDK 54
- `expo-location` - ~18.0.10

### UI Components
- `@gorhom/bottom-sheet` - Latest
- `react-native-gesture-handler` - ~2.28.0
- `@expo/vector-icons` - ^15.0.3

### Media
- `expo-image-picker` - Latest
- `expo-image` - ~3.0.11

## 🎯 Future Enhancements

- [ ] Implement image compression before upload (800×600)
- [ ] Add offline support with AsyncStorage caching
- [ ] Implement search and filter functionality
- [ ] Add landmark categories/tags
- [ ] Share landmark location via social media
- [ ] Add user authentication
- [ ] Implement landmark favorites
- [ ] Add distance calculation from current location
- [ ] Real-time updates with WebSocket
- [ ] Export landmarks to CSV/JSON

## 📄 License

This project was created for CSE489 Lab Mid-term assignment.

## 👥 Contributors

- **Developer**: Ahanaf Tanvir
- **Course**: CSE489
- **Institution**: BRACU

## 📞 Support

For issues or questions:
- Check the troubleshooting section above
- Review [Expo Documentation](https://docs.expo.dev/)
- Check [React Native Maps Documentation](https://github.com/react-native-maps/react-native-maps)

---

**Version**: 1.0.0  
**Last Updated**: December 8, 2025
