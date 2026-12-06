import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Sayfalarımızı içeri aktarıyoruz
import ListScreen from './screens/ListScreen';
import SavedScreen from './screens/SavedScreen';
import DetailScreen from './screens/DetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// 1. Alt Sekmeler (Bottom Tabs)
function TabNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Liste" component={ListScreen} />
      <Tab.Screen name="Kaydedilenler" component={SavedScreen} />
    </Tab.Navigator>
  );
}

// 2. Ana Yönlendirici (Stack Navigator)
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* Alt sekmelerimiz uygulamanın ana ekranı olacak */}
        <Stack.Screen 
          name="Ana" 
          component={TabNavigator} 
          options={{ headerShown: false }} // Tab'ın kendi başlığı var, bunu gizliyoruz
        />
        {/* Detay sayfası sekmelerin üstüne açılacak */}
        <Stack.Screen 
          name="Detay" 
          component={DetailScreen} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}