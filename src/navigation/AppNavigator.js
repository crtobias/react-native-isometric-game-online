import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { UserProvider } from '../context/UserContext.js';
import HomeScreen from '../screens/HomeScreen.js';
import SecondScreen from '../screens/SecondScreen.js';
import LoginScreen from '../screens/LoginScreen.js';
import FarmScreen from '../screens/FarmScreen.js';
import GameScreen from '../screens/GameScreen.js';
import GameCreateScreen from '../screens/GameCreateScreen.js';
import GameSolScreen from '../screens/GameSolScreen.js';
import GameWorldScreen from '../screens/GameWorldScreen.js';
import CasaScreen from '../screens/CasaScreen.js';
import ShopScreen from '../screens/ShopScreen.js';
import PetsScreen from '../screens/PetsScreen.js';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <UserProvider>
        <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>

          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Second" component={SecondScreen} />
          <Stack.Screen name="Farm" component={FarmScreen} />
          <Stack.Screen name="Casa" component={CasaScreen} />
          <Stack.Screen name="Game" component={GameScreen} />
          <Stack.Screen name="GameCreate" component={GameCreateScreen} />
          <Stack.Screen name="Solicitudes" component={GameSolScreen} />
          <Stack.Screen name="Mundos" component={GameWorldScreen} />
          <Stack.Screen name="Shop" component={ShopScreen} />
          <Stack.Screen name="Pets" component={PetsScreen} />

          
        </Stack.Navigator>
      </UserProvider>
    </NavigationContainer>

  );
}
