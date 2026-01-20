import React, { useEffect } from 'react';
import { View, StyleSheet, Image, FlatList } from 'react-native';
import { AppColors } from '../../../core/theme/Colors';
import { SearchBar } from '../../components/SearchBar';
import { HomeRepositoryImpl } from '../../../data/repositories/HomeRepositoryImpl';
import { FeaturedProductes } from '../../components/FeaturedProductes';
import { BANNERIMAGE } from '../../../utils/Images';
import {
  fetchCategories,
  fetchFeaturedProducts,
} from '../../redux/slices/homeSlice';
import type { RootState, AppDispatch } from '../../redux/store';
import { useSelector, useDispatch } from 'react-redux';
import { GetFeaturedProductsUseCase } from '../../../domain/usecases/GetFeaturedProductsUseCase';
import { CategoryHeader } from '../../components/CategoryItem';
import { GetCategoriesUseCase } from '../../../domain/usecases/GetCategoriesUseCase';

const repo = new HomeRepositoryImpl();
const useCase = new GetFeaturedProductsUseCase(repo);
const categoryUseCase = new GetCategoriesUseCase(repo);
const HomeScreen = () => {
  // const { categories, products } = useHomeViewModel(useCase);

  const dispatch = useDispatch<AppDispatch>();
  const { products, categories } = useSelector(
    (state: RootState) => state.home,
  );

  useEffect(() => {
    dispatch(fetchFeaturedProducts(useCase));
    dispatch(fetchCategories(categoryUseCase));
  }, []);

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
