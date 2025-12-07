import { Tabs } from "expo-router";
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { LandmarkProvider } from '../../context/LandmarkContext';
import { MaterialIcons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <LandmarkProvider>
        <Tabs
          screenOptions={{
            tabBarActiveTintColor: '#2563eb',
            tabBarInactiveTintColor: '#6b7280',
            tabBarStyle: {
              backgroundColor: '#ffffff',
              borderTopWidth: 1,
              borderTopColor: '#e5e7eb',
              height: 60,
              paddingBottom: 8,
              paddingTop: 8,
            },
            headerStyle: {
              backgroundColor: '#2563eb',
            },
            headerTintColor: '#ffffff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: 'Overview',
              tabBarIcon: ({ color, size }) => (
                <MaterialIcons name="map" size={size} color={color} />
              ),
              headerTitle: 'Landmark Map',
            }}
          />
          <Tabs.Screen
            name="records"
            options={{
              title: 'Records',
              tabBarIcon: ({ color, size }) => (
                <MaterialIcons name="list" size={size} color={color} />
              ),
              headerTitle: 'All Landmarks',
            }}
          />
          <Tabs.Screen
            name="new-entry"
            options={{
              title: 'New Entry',
              tabBarIcon: ({ color, size }) => (
                <MaterialIcons name="add-circle" size={size} color={color} />
              ),
              headerTitle: 'Add Landmark',
            }}
          />
        </Tabs>
      </LandmarkProvider>
    </GestureHandlerRootView>
  );
}
