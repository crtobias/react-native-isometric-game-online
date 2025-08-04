import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { UserProvider } from './context/UserContext';
import { GameProvider } from './context/GameContext';
import { AlertProvider } from './context/AlertContext'; // <--- Asegurate de importar esto
import AppNavigator from './navigation/AppNavigator';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AlertProvider>
        <UserProvider>
          <GameProvider>
            <AppNavigator />
          </GameProvider>
        </UserProvider>
      </AlertProvider>
    </GestureHandlerRootView>
  );
}
