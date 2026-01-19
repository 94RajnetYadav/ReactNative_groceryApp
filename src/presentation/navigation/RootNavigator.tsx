import React, { useState } from 'react';
import OnboardingNavigator from './OnboardingNavigator';
import AuthNavigator from './AuthNavigator';
import BottomTabNavigator from './BottomTabNavigator';

const RootNavigator = () => {
  const [isOnboardingDone, setIsOnboardingDone] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 1️⃣ First time users
  if (!isOnboardingDone) {
    return <OnboardingNavigator onFinish={() => setIsOnboardingDone(true)} />;
  }

  // 2️⃣ Logged in users
  if (isLoggedIn) {
    return <BottomTabNavigator />;
  }

  // 3️⃣ Auth flow
  return <AuthNavigator onLoginSuccess={() => setIsLoggedIn(true)} />;
};

export default RootNavigator;
