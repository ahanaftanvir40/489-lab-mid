# Bangladesh Landmarks App - Setup Instructions

A React Native Expo application for managing and visualizing landmark records in Bangladesh with an interactive map view.

## Features

✅ **Bottom Tab Navigation**: Three tabs for Overview (Map), Records (List), and New Entry (Form)
✅ **Interactive Map**: OpenStreetMap/Google Maps centered on Bangladesh with custom markers
✅ **Bottom Sheet Details**: Tap markers to see landmark details with quick edit/delete actions
✅ **Card-Based List**: Scrollable list of landmarks with swipe actions
✅ **Landmark Form**: Add/edit landmarks with GPS detection and image picker
✅ **Image Support**: Select from gallery or take photos
✅ **GPS Detection**: Automatically detect current location coordinates
✅ **Custom Styling**: Night mode themed map with styled markers

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- For Android: Android Studio or Expo Go app
- For iOS: Xcode (Mac only) or Expo Go app

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the App

### Using Expo Go (Recommended for Development)

1. Start the development server:
```bash
npm start
```

2. Scan the QR code with:
   - **Android**: Expo Go app
   - **iOS**: Camera app (will open in Expo Go)

### Using Android Emulator

```bash
npm run android
```

### Using iOS Simulator (Mac only)

```bash
npm run ios
```

## Project Structure

```
frontend/
├── app/
│   ├── _layout.tsx          # Tab navigation layout
│   ├── index.tsx            # Overview (Map) screen
│   ├── records.tsx          # Records (List) screen
│   └── new-entry.tsx        # New Entry (Form) screen
├── context/
│   └── LandmarkContext.tsx  # Global state management
├── types/
│   └── landmark.ts          # TypeScript interfaces
├── utils/
│   └── helpers.ts           # Utility functions
├── constants/
│   └── theme.ts             # Theme colors and constants
└── app.json                 # Expo configuration
```

## Key Dependencies

- `react-native-maps`: Map view component
- `expo-location`: GPS location services
- `expo-image-picker`: Image selection and camera
- `@gorhom/bottom-sheet`: Bottom sheet component
- `react-native-gesture-handler`: Swipe gestures

## App Features by Screen

### 1. Overview (Map View)
- Interactive map centered on Bangladesh (23.6850°N, 90.3563°E)
- Custom red markers for each landmark
- Night mode/styled map theme
- Tap markers to open bottom sheet with:
  - Landmark title and image
  - Coordinates
  - Edit and Delete buttons

### 2. Records (List View)
- Card-based layout with landmark information
- Each card shows:
  - Title and image
  - Coordinates
  - Description
  - Creation date
- Swipe left on cards for:
  - Edit action (blue)
  - Delete action (red)
- Empty state when no landmarks exist

### 3. New Entry (Form)
- Text input for landmark title
- Coordinate inputs (latitude/longitude)
- "Detect GPS" button for automatic location
- Description text area (optional)
- Image picker with two options:
  - Choose from Gallery
  - Take Photo
- Image preview with remove option
- Add/Update button with validation
- Cancel button to reset form

## Mock Data

The app comes with 5 pre-loaded Bangladesh landmarks:
1. National Martyrs Memorial
2. Ahsan Manzil (Pink Palace)
3. Lalbagh Fort
4. Shat Gombuj Mosque
5. Cox's Bazar Beach

## Permissions Required

### Android
- `ACCESS_FINE_LOCATION`: GPS detection
- `ACCESS_COARSE_LOCATION`: Location services
- `CAMERA`: Take photos
- `READ_EXTERNAL_STORAGE`: Access photo library

### iOS
- Location When In Use
- Camera Access
- Photo Library Access

## Validation Rules

- **Title**: Required, non-empty
- **Latitude**: Required, must be between -90 and 90
- **Longitude**: Required, must be between -180 and 180
- **Image**: Required, must select or take a photo

## Error Handling

- Form validation with alert dialogs
- Permission denial handling
- GPS detection errors
- Network/location service errors
- Delete confirmations

## Color Scheme

- **Primary Blue**: #2563eb (buttons, active tab)
- **Danger Red**: #ef4444 (delete actions, markers)
- **Background**: #f3f4f6 (app background)
- **Surface**: #ffffff (cards, inputs)
- **Text**: #1f2937 (primary text)

## Future Enhancements

- Backend REST API integration
- Image resizing to 800×600 before upload
- Edit functionality with pre-filled form
- Real-time landmark updates
- Search and filter landmarks
- Landmark categories/tags
- Share landmark location
- Offline support

## Troubleshooting

### Maps not showing
- Ensure react-native-maps is properly installed
- For Android: Add Google Maps API key in app.json
- Restart the Expo development server

### GPS not working
- Enable location services on device
- Grant location permissions in app settings
- Try on physical device (emulator GPS may be limited)

### Images not loading
- Grant camera and photo library permissions
- Check if image URIs are valid
- Try restarting the app

## Notes

- This is a UI-only implementation with mock data
- Images are stored as URIs (not uploaded to server yet)
- Backend REST API integration is pending
- State is managed in-memory (not persisted)

## Development Commands

```bash
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on web
npm run web

# Lint code
npm run lint

# Reset project cache
npm run reset-project
```

## Support

For issues or questions, please refer to:
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Maps](https://github.com/react-native-maps/react-native-maps)
- [React Navigation](https://reactnavigation.org/)
