import React from 'react';
import { View, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { AppColors } from '../../core/theme/Colors';
import { BottomTabIcon } from '../../utils/Images';

const CustomTabBar = ({ state, navigation }: BottomTabBarProps) => {
  return (
    <View style={styles.container}>
      {/* Home */}
      <TouchableOpacity
        style={styles.tab}
        onPress={() => navigation.navigate('Home')}
      >
        <Image
          source={BottomTabIcon.hometabicon}
          style={[styles.icon, state.index === 0 && styles.activeIcon]}
          resizeMode="contain"
        />
      </TouchableOpacity>

      {/* Profile */}
      <TouchableOpacity
        style={styles.tab}
        onPress={() => navigation.navigate('Profile')}
      >
        <Image
          source={BottomTabIcon.profiletabicon}
          style={[styles.icon, state.index === 1 && styles.activeIcon]}
          resizeMode="contain"
        />
      </TouchableOpacity>
      {/* Heart */}
      <TouchableOpacity
        style={styles.tab}
        onPress={() => navigation.navigate('Favorites')}
      >
        <Image
          source={BottomTabIcon.herttabicon}
          style={[styles.icon, state.index === 2 && styles.activeIcon]}
          resizeMode="contain"
        />
      </TouchableOpacity>

      {/* 🟢 BIG CART BUTTON */}
      <TouchableOpacity
        style={styles.cartButton}
        onPress={() => navigation.navigate('Favorites')}
      >
        <Image
          source={BottomTabIcon.addtocarticon}
          style={styles.cartIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </View>
  );
};

export default CustomTabBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 60,
    backgroundColor: '#fff',
    // borderTopLeftRadius: 20,
    // borderTopRightRadius: 20,
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 30,
    elevation: 10,
  },

  tab: {
    flex: 1,
    // width: 90,
    alignItems: 'flex-start',
  },

  icon: {
    width: 22,
    height: 22,
    tintColor: '#999',
  },

  activeIcon: {
    tintColor: '#4CAF50',
  },

  cartButton: {
    width: 64,
    height: 64,
    borderRadius: 32, // perfect circle
    backgroundColor: '#6BCF4A', // green button
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    right: 16,
    bottom: 20,

    // 🔹 White border
    borderWidth: 4,
    borderColor: '#FFFFFF',

    // 🔹 Shadow

    shadowColor: '#000', // iOS
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },

  cartIcon: {
    width: 28,
    height: 28,
    tintColor: '#fff',
  },
});
