import React, { useState } from 'react';
import { View } from 'react-native';
import WelcomeScreen from './welcome';
import LoginScreen from './(auth)/login';
import HomeScreen from './tabs/home';


export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  if (showWelcome) {
    return <WelcomeScreen onContinue={() => setShowWelcome(false)} />;
  }

  if (!loggedIn) {
    return <LoginScreen onLogin={() => setLoggedIn(true)} />;
  }

  return <HomeScreen />;
}
