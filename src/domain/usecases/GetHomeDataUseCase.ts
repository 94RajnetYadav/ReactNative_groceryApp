import { HomeRepository } from '../repositories/HomeRepository';

export class GetHomeDataUseCase {
  constructor(private repo: HomeRepository) {}

  execute() {
    return {
      categories: this.repo.getCategories(),
      products: this.repo.getFeaturedProducts(),
    };
  }
}
