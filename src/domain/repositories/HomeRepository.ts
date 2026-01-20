import { Product } from '../entities/Product';
import { Category } from '../entities/Category';

export interface HomeRepository {
  // getCategories(): Category[];
  getCategories(): Promise<Category[]>;
  getFeaturedProducts(): Promise<any[]>;
}
