import Ionicons from '@react-native-vector-icons/ionicons';
import React from 'react';
import { View, Text, Image, StyleSheet, FlatList } from 'react-native';

export const CategoryHeader = ({ categories }: any) => (
  <View style={styles.categoryHeaderList}>
    <View style={styles.categoryHeader}>
      <Text style={styles.categoryTitle}>Categories</Text>
      <Ionicons name="chevron-forward" size={22} color="#999" />
    </View>
    <View>
      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => <CategoryItem item={item} />}
      />
    </View>
  </View>
);

export const CategoryItem = ({ item }: any) => (
  <View style={styles.container}>
    <View style={styles.circle}>
      <Image source={item.icon} style={styles.icon} resizeMode="contain" />
    </View>
    <Text style={styles.text}>{item.title}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginHorizontal: 12 },
  circle: {
    width: 60,
    height: 60,
    borderRadius: 30, // 👈 makes it a circle
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',

    // optional shadow
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  icon: { width: 40, height: 40, borderRadius: 25 },
  text: { marginTop: 6, fontSize: 12 },

  categoryHeaderList: {
    // paddingHorizontal: 16,
    paddingBottom: 12,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginRight: 6,
    color: '#000',
  },
});
