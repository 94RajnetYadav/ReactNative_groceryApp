import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
// import Ionicons from 'react-native-vector-icons/Ionicons';
import { AppColors } from '../../core/theme/Colors';
import Ionicons from '@react-native-vector-icons/ionicons';

export const SearchBar = () => (
  <View style={styles.container}>
    <Ionicons name="search-outline" size={24} />
    <TextInput placeholder="Search keywords..." style={styles.input} />
    <Ionicons name="options-outline" size={24} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.backgroundlightgreen,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginVertical: 14,
  },
  input: { flex: 1, marginHorizontal: 10 },
});
