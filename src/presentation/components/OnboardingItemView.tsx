import React from 'react';
import { View, Image, StyleSheet, Dimensions } from 'react-native';
import { AppColors } from '../../core/theme/Colors';

const { width, height } = Dimensions.get('window');

export const OnboardingItemView = ({ item }: any) => {
  return (
    <View style={styles.container}>
      <Image
        source={item.image}
        style={styles.image}
        resizeMode="cover"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width,
    height: height,
    backgroundColor: AppColors.white,
  },
  image: {
    width: width,
    height: height,
  },
});

