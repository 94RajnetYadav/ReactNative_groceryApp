import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { IMAGES } from '../../../utils/Images';
import AppInput from '../../components/AppInput';
import { AppButton } from '../../components/AppButton';
import { AppColors } from '../../../core/theme/Colors';
import { useLoginViewModel } from '../../viewmodels/LoginViewModel';


type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};
type LoginScreenProps = {
  onSignUpSuccess: () => void;
};
const SignupScreen = ({ onSignUpSuccess }: LoginScreenProps) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const {
    email,
    password,
    phonenumber,
    setEmail,
    setPassword,
    setPhonenumber,
    onLogin,
  } = useLoginViewModel({ onLoginSuccess: onSignUpSuccess });

  return (
    <View style={styles.container}>
      {/* 🔹 Background Image */}
      <ImageBackground
        source={IMAGES.womanWithShopingBagSignup}
        style={styles.background}
        resizeMode="cover"
      />

      {/* 🔹 Card on Top (Like Flutter Stack) */}
      <View style={styles.card}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Quickly create account</Text>

        <AppInput
          placeholder="Email Address"
          value={email}
          leftIcon="mail-outline"
          onChangeText={setEmail}
        />

        <AppInput
          placeholder="Phone Number"
          value={phonenumber}
          leftIcon="call-outline"
          keyboardType="phone-pad"
          maxLength={10}
          onChangeText={setPhonenumber}
        />

        <AppInput
          placeholder="Password"
          secureTextEntry
          leftIcon="lock-closed-outline"
          value={password}
          onChangeText={setPassword}
        />

        <AppButton title="Signup" onPress={onLogin} />

        {/* <Text style={styles.signup}>
          Already have an account? <Text style={styles.signupBold}>Login</Text>
        </Text> */}

        <Text style={styles.signup}>
          Already have an account?{' '}
          <Text
            style={styles.signupBold}
            onPress={() => navigation.navigate('Login')}
          >
            Login
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.black,
  },

  // 🔹 Fullscreen Image
  background: {
    position: 'absolute',
    width: '100%',
    height: '80%',
  },

  // 🔹 Floating Card
  card: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: AppColors.cardBackground,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
  },

  title: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 0.9,
    marginBottom: 4,
  },

  subtitle: {
    color: AppColors.textSecondary,
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 24,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  remember: {
    color: AppColors.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },

  forgot: {
    color: AppColors.lightblue,
    fontSize: 14,
    fontWeight: '500',
  },

  signup: {
    textAlign: 'center',
    marginTop: 18,

    color: AppColors.textSecondary,
    fontSize: 16,
    fontWeight: '500',
  },

  signupBold: {
    color: AppColors.black,
    fontWeight: '600',
  },
});
