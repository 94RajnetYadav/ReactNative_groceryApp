import { useEffect, useState } from 'react';
import { GetHomeDataUseCase } from '../../domain/usecases/GetHomeDataUseCase';
import { Category } from '../../domain/entities/Category';
import { Product } from '../../domain/entities/Product';

export const useHomeViewModel = (useCase: GetHomeDataUseCase) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const data = useCase.execute();
    setCategories(data.categories);
    setProducts(data.products);
  }, []);

  return { categories, products };
};
