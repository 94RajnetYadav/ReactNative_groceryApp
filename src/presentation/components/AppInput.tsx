import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { AppColors } from '../../core/theme/Colors';

const AppInput = ({
  placeholder,
  secureTextEntry,
  value,
  onChangeText,
  leftIcon,
  keyboardType = 'default',
  maxLength,
}: any) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const isPassword = secureTextEntry;

  return (
    <View style={styles.container}>
      {/* 🔒 / 📧 Left Icon */}
      {leftIcon && (
        <Ionicons
          name={leftIcon}
          size={25}
          color={AppColors.textSecondary}
          style={styles.leftIcon}
        />
      )}

      <TextInput
        placeholder={placeholder}
        style={styles.input}
        secureTextEntry={isPassword && !isPasswordVisible}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        maxLength={maxLength}
        placeholderTextColor={AppColors.textSecondary}
      />

      {/* 👁 Eye Icon */}
      {isPassword && (
        <TouchableOpacity
          onPress={() => setIsPasswordVisible(!isPasswordVisible)}
        >
          <Ionicons
            name={isPasswordVisible ? 'eye-outline' : 'eye-off-outline'}
            size={25}
            color={AppColors.textSecondary}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default AppInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.white,
    borderRadius: 12,
    marginBottom: 16,
    paddingHorizontal: 16,
    height: 56,
  },

  leftIcon: {
    marginRight: 12,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: AppColors.black,
  },
});
