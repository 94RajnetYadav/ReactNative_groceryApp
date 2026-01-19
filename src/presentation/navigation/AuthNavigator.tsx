import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/AuthScreen/LoginScreen';

import ForgotPasswordScreen from '../screens/AuthScreen/FavoritesScreen';
import SignupScreen from '../screens/AuthScreen/SignupScreen';

const Stack = createNativeStackNavigator();

type AuthNavigatorProps = {
  onLoginSuccess: () => void;
  onSignUpSuccess: () => void;
};

const AuthNavigator = ({
  onLoginSuccess,
  onSignUpSuccess,
}: AuthNavigatorProps) => {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{ headerShown: false }}
    >
      {/* <Stack.Screen name="Login" component={LoginScreen} /> */}
      <Stack.Screen name="Login">
        {props => <LoginScreen {...props} onLoginSuccess={onLoginSuccess} />}
      </Stack.Screen>
      <Stack.Screen name="Signup">
        {props => <SignupScreen {...props} onSignUpSuccess={onSignUpSuccess} />}
      </Stack.Screen>
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;

const styles = StyleSheet.create({});
