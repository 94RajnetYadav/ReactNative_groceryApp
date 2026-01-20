import { HomeRepository } from '../repositories/HomeRepository';
import { Product } from '../entities/Product';
import { Category } from '../entities/Category';

export class GetFeaturedProductsUseCase {
  constructor(private repository: HomeRepository) {}

  execute(): Promise<Product[]> {
    return this.repository.getFeaturedProducts();
  }
}
