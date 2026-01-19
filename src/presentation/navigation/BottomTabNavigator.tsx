// import React from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// // import Ionicons from 'react-native-vector-icons/Ionicons';

// import HomeScreen from '../screens/HomeScreen';
// // import ProfileScreen from '../screens/ProfileScreen';
// import { AppColors } from '../../core/theme/Colors';
// import Ionicons from '@react-native-vector-icons/ionicons';
// import { Image, ImageSourcePropType } from 'react-native';
// import { BottomTabIcon } from '../../utils/Images';

// export type BottomTabParamList = {
//   Home: undefined;
//   Profile: undefined;
//   Favorites: undefined;
// };

// const Tab = createBottomTabNavigator<BottomTabParamList>();

// const BottomTabNavigator = () => {
//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         headerShown: false,
//         tabBarShowLabel: false,
//         tabBarActiveTintColor: AppColors.primary,
//         tabBarInactiveTintColor: '#999',
//         tabBarStyle: {
//           height: 60,
//           paddingBottom: 8,
//         },
//         tabBarIcon: ({ focused }) => {
//           let iconSource: ImageSourcePropType;

//           if (route.name === 'Home') {
//             iconSource = BottomTabIcon.hometabicon;
//           } else if (route.name === 'Profile') {
//             iconSource = BottomTabIcon.profiletabicon;
//           } else {
//             iconSource = BottomTabIcon.hometabicon;
//           }

//           return (
//             <Image
//               source={iconSource}
//               style={{
//                 width: 24,
//                 height: 24,
//                 tintColor: focused ? '#4CAF50' : '#999',
//               }}
//               resizeMode="contain"
//             />
//           );
//         },
//       })}
//     >
//       <Tab.Screen
//         name="Home"
//         component={HomeScreen}
//         options={{
//           title: 'Home',
//           tabBarIcon: ({ focused }) => (
//             <Image
//               source={BottomTabIcon.hometabicon}
//               style={{
//                 width: 24,
//                 height: 24,
//                 tintColor: focused ? '#4CAF50' : '#999',
//               }}
//               resizeMode="contain"
//             />
//           ),
//         }}
//       />

//       <Tab.Screen
//         name="Profile"
//         component={HomeScreen}
//         options={{
//           title: 'Profile',
//           tabBarIcon: ({ focused }) => (
//             <Image
//               source={BottomTabIcon.profiletabicon}
//               style={{
//                 width: 24,
//                 height: 24,
//                 tintColor: focused ? '#4CAF50' : '#999',
//               }}
//               resizeMode="contain"
//             />
//           ),
//         }}
//       />

//       <Tab.Screen
//         name="Favorites"
//         component={HomeScreen}
//         options={{
//           title: 'Favorites',
//           tabBarIcon: ({ focused }) => (
//             <Image
//               source={BottomTabIcon.herttabicon}
//               style={{
//                 width: 24,
//                 height: 24,
//                 tintColor: focused ? '#4CAF50' : '#999',
//               }}
//               resizeMode="contain"
//             />
//           ),
//         }}
//       />
//     </Tab.Navigator>
//   );
// };

// export default BottomTabNavigator;

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/Home_Screen/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
// import FavoritesScreen from '../screens/FavoritesScreen';
import CustomTabBar from './CustomTabBar';
import FavoritesScreen from '../screens/AuthScreen/FavoritesScreen';

export type BottomTabParamList = {
  Home: undefined;
  Profile: undefined;
  Favorites: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={props => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
