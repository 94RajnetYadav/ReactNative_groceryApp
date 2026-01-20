import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { Product } from '../../../domain/entities/Product';
import { GetFeaturedProductsUseCase } from '../../../domain/usecases/GetFeaturedProductsUseCase';
import { GetCategoriesUseCase } from '../../../domain/usecases/GetCategoriesUseCase';
import { Category } from '../../../domain/entities/Category';

export const fetchFeaturedProducts = createAsyncThunk(
  'home/fetchFeaturedProducts',
  async (useCase: GetFeaturedProductsUseCase) => {
    return await useCase.execute();
  },
);

export const fetchCategories = createAsyncThunk(
  'home/fetchCategories',
  async (useCase: GetCategoriesUseCase) => {
    return await useCase.execute();
  },
);

interface HomeState {
  products: Product[];
  categories: Category[];
  loading: boolean;
}

const initialState: HomeState = {
  products: [],
  categories: [],
  loading: false,
};

const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchFeaturedProducts.pending, state => {
        state.loading = true;
      })
      .addCase(fetchFeaturedProducts.fulfilled, (state, action) => {
        state.products = action.payload;
        state.loading = false;
      })
      // .addCase(fetchFeaturedProducts.rejected, state => {
      //   state.loading = false;
      // });

      // categories
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
        state.loading = false;
      });
  },
});

export default homeSlice.reducer;
