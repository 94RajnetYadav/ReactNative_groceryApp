import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { IMAGES } from '../../../utils/Images';
import { AppColors } from '../../../core/theme/Colors';
import AppInput from '../../components/AppInput';
import { AppButton } from '../../components/AppButton';
import { useLoginViewModel } from '../../viewmodels/LoginViewModel';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
  ForgotPassword: undefined;
};

type LoginScreenProps = {
  onLoginSuccess: () => void;
};

const LoginScreen = ({ onLoginSuccess }: LoginScreenProps) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const {
    email,
    password,
    rememberMe,
    setEmail,
    setPassword,
    setRememberMe,
    onLogin,
  } = useLoginViewModel({ onLoginSuccess });

  return (
    <View style={styles.container}>
      {/* 🔹 Background Image */}
      <ImageBackground
        source={IMAGES.womanWithShopingBag}
        style={styles.background}
        resizeMode="cover"
      />

      {/* 🔹 Card on Top (Like Flutter Stack) */}
      <View style={styles.card}>
        <Text style={styles.title}>Welcome back!</Text>
        <Text style={styles.subtitle}>Sign in to your account</Text>

        <AppInput
          placeholder="Email Address"
          value={email}
          leftIcon="mail-outline"
          onChangeText={setEmail}
        />

        <AppInput
          placeholder="Password"
          secureTextEntry
          leftIcon="lock-closed-outline"
          value={password}
          onChangeText={setPassword}
        />

        <View style={styles.row}>
          <TouchableOpacity onPress={() => setRememberMe(!rememberMe)}>
            <Text style={styles.remember}>
              {rememberMe ? '☑' : '☐'} Remember me
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('ForgotPassword')}
          >
            <Text style={styles.forgot}>Forgot password?</Text>
          </TouchableOpacity>
        </View>

        <AppButton title="Login" onPress={onLogin} />

        <Text style={styles.signup}>
          Don’t have an account?{' '}
          <Text
            style={styles.signupBold}
            onPress={() => navigation.navigate('Signup')}
          >
            Sign up
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default LoginScreen;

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
