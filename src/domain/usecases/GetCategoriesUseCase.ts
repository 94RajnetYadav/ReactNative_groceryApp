// domain/usecases/GetCategoriesUseCase.ts
import { HomeRepository } from '../repositories/HomeRepository';
import { Category } from '../entities/Category';

export class GetCategoriesUseCase {
  constructor(private repository: HomeRepository) {}

  async execute(): Promise<Category[]> {
    const categories = await this.repository.getCategories();
    return categories.flat();
  }
}
