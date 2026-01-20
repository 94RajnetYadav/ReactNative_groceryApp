import Ionicons from '@react-native-vector-icons/ionicons';
import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { AppColors } from '../../core/theme/Colors';
import { BottomTabIcon } from '../../utils/Images';

export const FeaturedProductes = {
  Header: ({ title }: any) => (
    <View style={styles.FeatureHeader}>
      <Text style={styles.ProductsTitle}>{title}</Text>
      <Ionicons name="chevron-forward" size={22} color="#999" />
    </View>
  ),

  Card: ({ item }: any) => {
    const [qty, setQty] = useState(item.qty ?? 0);

    const increment = () => setQty(qty + 1);
    const decrement = () => {
      if (qty > 1) setQty(qty - 1);
      else setQty(0);
    };

    return (
      <View style={styles.card}>
        <TouchableOpacity style={styles.heart}>
          <Ionicons
            name={item.isFavorite ? 'heart' : 'heart-outline'}
            size={18}
            color={item.isFavorite ? 'red' : '#999'}
          />
        </TouchableOpacity>

        <Image
          source={{ uri: item.image }}
          style={styles.image}
          resizeMode="contain"
        />

        <Text style={styles.price}>${item.price}</Text>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.weight}>{item.weight}</Text>

        <View style={styles.divider} />

        {qty === 0 ? (
          <TouchableOpacity style={styles.cartBtn} onPress={() => setQty(1)}>
            <Image
              source={BottomTabIcon.addtocarticon}
              style={styles.cartIcon}
              resizeMode="contain"
            />
            <Text style={styles.cartText}>Add to cart</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.qtyRow}>
            <TouchableOpacity onPress={decrement}>
              <Ionicons name="remove" size={22} color={AppColors.green} />
            </TouchableOpacity>

            <Text style={styles.qtyText}>{qty}</Text>

            <TouchableOpacity onPress={increment}>
              <Ionicons name="add" size={22} color={AppColors.green} />
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  },
};

const styles = StyleSheet.create({
  FeatureHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    marginTop: 10,
  },
  ProductsTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  card: {
    backgroundColor: AppColors.white,
    borderRadius: 8,
    padding: 12,
    width: '47%',
    marginBottom: 16,
    alignItems: 'center',
  },
  heart: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  image: { width: '100%', height: 100, borderRadius: 40, overflow: 'hidden' },
  price: { color: 'green', fontWeight: '700', paddingTop: 8 },
  name: { fontWeight: '600' },
  weight: { color: '#777' },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 4,
  },
  qtyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingTop: 8,
  },
  qtyText: {
    fontWeight: '600',
  },
  cartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 8,
  },
  cartIcon: {
    width: 22,
    height: 22,
    tintColor: AppColors.green,
  },
  cartText: {
    marginLeft: 6,
    fontWeight: '600',
  },
});
