import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import AppInput from '../../components/AppInput';
import { AppButton } from '../../components/AppButton';
import { AppColors } from '../../../core/theme/Colors';
import { useNavigation } from '@react-navigation/native';
import { useForgotPasswordViewModel } from '../../viewmodels/ForgotPasswordViewModel';
import { SendResetLinkUseCase } from '../../../domain/usecases/SendResetLinkUseCase';
import { AuthRepositoryImpl } from '../../../data/repositories/AuthRepositoryImpl';

const repo = new AuthRepositoryImpl();
const useCase = new SendResetLinkUseCase(repo);

const ForgotPasswordScreen = () => {
  const navigation = useNavigation<any>();
  const { email, setEmail, loading, onSendLink } =
    useForgotPasswordViewModel(useCase);

  return (
    <View style={styles.container}>
      {/* 🔙 Back */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ paddingLeft: 5, paddingBottom: 12 }} // 👈 increases press area
        >
          <Ionicons name="arrow-back" size={25} color="#000" />
        </TouchableOpacity>

        <Text style={styles.header}>Password Recovery</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Forgot Password</Text>
        <Text style={styles.subtitle}>
          Lorem ipsum dolor sit amet, consectetur sadipscing elit, sed diam
          nonumy
        </Text>

        <AppInput
          placeholder="Email Address"
          value={email}
          leftIcon="mail-outline"
          onChangeText={setEmail}
        />

        <AppButton title="Send link" loading={loading} onPress={onSendLink} />
      </View>
    </View>
  );
};

export default ForgotPasswordScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.cardBackground,
    padding: 20,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: 24,
  },

  header: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    marginTop: -24,
    paddingTop: 10,
    paddingLeft: 70,
  },
  content: {
    marginTop: 60,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    color: AppColors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 20,
  },
});
