import React, { useEffect } from 'react';
import { StatusBar, Linking, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { GameProvider, useGame } from './src/context/GameContext';
import { navigationRef, replace } from './navigationRef';
import PreviewScreen from './src/screens/PreviewScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import HomeScreen from './src/screens/HomeScreen';
import AddBookScreen from './src/screens/AddBookScreen';
import InfoBookScreen from './src/screens/InfoBookScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import AboutScreen from './src/screens/AboutScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';

const Stack = createStackNavigator();


export default function App() {

  useEffect(() => {
    const handleDeepLink = (url) => {
      if (!url || globalThis.__deeplinkRedirected) return;
      globalThis.__deeplinkRedirected = true;
      replace('Preview');
    };

    Linking.getInitialURL().then(handleDeepLink);
    const subscription = Linking.addEventListener('url', ({ url }) => handleDeepLink(url));
    return () => subscription.remove();
  }, []);

  return (
    <GameProvider>
      <NavigationContainer ref={navigationRef}>
        <StatusBar 
          barStyle="light-content" 
          backgroundColor="transparent" 
          translucent 
          />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Preview" component={PreviewScreen} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
           <Stack.Screen name="AddBook" component={AddBookScreen} />
           <Stack.Screen name="InfoBook" component={InfoBookScreen} />
           <Stack.Screen name="Settings" component={SettingsScreen} />
           <Stack.Screen name="About" component={AboutScreen} />
           <Stack.Screen name="Favorites" component={FavoritesScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </GameProvider>
  );
}