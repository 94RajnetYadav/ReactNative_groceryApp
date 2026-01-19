import React from 'react';
import { View, StyleSheet, Image, FlatList } from 'react-native';
import { AppColors } from '../../../core/theme/Colors';
import { SearchBar } from '../../components/SearchBar';
import { useHomeViewModel } from '../../viewmodels/HomeViewModel';
import { HomeRepositoryImpl } from '../../../data/repositories/HomeRepositoryImpl';
import { GetHomeDataUseCase } from '../../../domain/usecases/GetHomeDataUseCase';
import { CategoryHeader } from '../../components/CategoryItem';
import { FeaturedProductes } from '../../components/FeaturedProductes';
import { BANNERIMAGE } from '../../../utils/Images';

const repo = new HomeRepositoryImpl();
const useCase = new GetHomeDataUseCase(repo);

const HomeScreen = () => {
  const { categories, products } = useHomeViewModel(useCase);

  return (
    <FlatList
      data={products}
      keyExtractor={item => item.id.toString()}
      numColumns={2}
      showsVerticalScrollIndicator={false}
      columnWrapperStyle={{ justifyContent: 'space-between' }}
      ListHeaderComponent={
        <>
          <SearchBar />

          <View style={styles.banner}>
            <Image
              source={BANNERIMAGE.banner1}
              style={styles.icon}
              resizeMode="cover"
            />
          </View>

          <CategoryHeader categories={categories} />

          {/* Section title */}
          <FeaturedProductes.Header title="Featured Products" />
        </>
      }
      renderItem={({ item }) => <FeaturedProductes.Card item={item} />}
      contentContainerStyle={styles.content}
    />
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  content: {
    paddingBottom: 20,
    paddingHorizontal: 16,
    backgroundColor: AppColors.screenBackground,
  },
  banner: {
    height: 300,
    backgroundColor: AppColors.lightblue,
    marginBottom: 12,
    overflow: 'hidden',
  },
  icon: {
    width: '100%',
    height: '100%',
  },
});
