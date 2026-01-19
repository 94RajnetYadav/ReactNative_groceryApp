import { HomeRepository } from '../../domain/repositories/HomeRepository';
import { CATEGORIES, IMAGES, PRODUCTSIMAGE } from '../../utils/Images';

export class HomeRepositoryImpl implements HomeRepository {
  getCategories() {
    return [
      { id: '1', title: 'Vegetables', icon: CATEGORIES.categories1 },
      { id: '2', title: 'Fruits', icon: CATEGORIES.categories2 },
      { id: '3', title: 'Beverages', icon: CATEGORIES.categories3 },
      { id: '4', title: 'Grocery', icon: CATEGORIES.categories4 },
      { id: '5', title: 'Edible oil', icon: CATEGORIES.categories5 },
      { id: '6', title: 'Household', icon: CATEGORIES.categories6 },
    ];
  }

  getFeaturedProducts() {
    return [
      {
        id: '1',
        name: 'Fresh Peach',
        price: 8.0,
        weight: 'dozen',
        image: PRODUCTSIMAGE.products1,
        isFavorite: false,
        qty: 1,
      },
      {
        id: '2',
        name: 'Avocado',
        price: 7.0,
        weight: '2.0 lbs',
        image: 'IMAGES.avocado,',
        isFavorite: true,
        qty: 0,
      },
      {
        id: '1',
        name: 'Fresh Peach',
        price: 8.0,
        weight: 'dozen',
        image: PRODUCTSIMAGE.products1,
        isFavorite: false,
        qty: 0,
      },
      {
        id: '1',
        name: 'Fresh Peach',
        price: 8.0,
        weight: 'dozen',
        image: PRODUCTSIMAGE.products1,
        isFavorite: false,
        qty: 1,
      },
      {
        id: '1',
        name: 'Fresh Peach',
        price: 8.0,
        weight: 'dozen',
        image: PRODUCTSIMAGE.products1,
        isFavorite: false,
        qty: 0,
      },
    ];
  }
}
