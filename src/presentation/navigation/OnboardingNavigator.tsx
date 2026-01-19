import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OnboardingScreen from '../screens/OnboardingScreen';

const Stack = createNativeStackNavigator();

type Props = {
  onFinish: () => void;
};

const OnboardingNavigator = ({ onFinish }: Props) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding">
        {props => <OnboardingScreen {...props} onFinish={onFinish} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

export default OnboardingNavigator;
