import {
  getFirestore,
  collection,
  getDocs,
} from '@react-native-firebase/firestore';
import { HomeRepository } from '../../domain/repositories/HomeRepository';
import { CATEGORIES, IMAGES, PRODUCTSIMAGE } from '../../utils/Images';
import {
  QueryDocumentSnapshot,
  DocumentData,
} from '@react-native-firebase/app/lib/internal/web/firebaseFirestore';
import { Categories, Product } from '../../domain/entities/Product';
import { Category } from '../../domain/entities/Category';

export class HomeRepositoryImpl implements HomeRepository {
  private db = getFirestore();
  // getCategories() {
  //   return [
  //     { id: '1', title: 'Vegetables', icon: CATEGORIES.categories1 },
  //     { id: '2', title: 'Fruits', icon: CATEGORIES.categories2 },
  //     { id: '3', title: 'Beverages', icon: CATEGORIES.categories3 },
  //     { id: '4', title: 'Grocery', icon: CATEGORIES.categories4 },
  //     { id: '5', title: 'Edible oil', icon: CATEGORIES.categories5 },
  //     { id: '6', title: 'Household', icon: CATEGORIES.categories6 },
  //   ];
  // }

  async getCategories(): Promise<Category[]> {
    // const snapshot = await getDocs(collection(db, 'categories'));

    // return snapshot.docs.map(doc => {
    //   const data = doc.data();
    //   return {
    //     id: doc.id,
    //     title: data.title,
    //     icon: PRODUCTSIMAGE[data.icon], // image key from firebase
    //   };
    // });

    try {
      console.log('Product Data trigger:');

      const snapshot = await getDocs(collection(this.db, 'categories'));

      console.log('Product Data trigger2:');

      return snapshot.docs.map(
        (doc: QueryDocumentSnapshot<DocumentData>): Categories => {
          const data = doc.data();

          console.log('Categories Data:', data);

          return {
            id: doc.id,
            title: data.title,
            icon: data.image,
          };
        },
      );
    } catch (error) {
      console.error('❌ Error fetching featured categroies:', error);

      // 🔥 Clean Architecture rule:
      // Repository should NOT crash UI
      // Return empty list OR throw domain error

      return [];
    }
  }

  async getFeaturedProducts(): Promise<Product[]> {
    try {
      console.log('Product Data trigger:');

      const snapshot = await getDocs(collection(this.db, 'products'));

      console.log('Product Data trigger2:');

      return snapshot.docs.map(
        (doc: QueryDocumentSnapshot<DocumentData>): Product => {
          const data = doc.data();

          console.log('Product Data:', data);

          return {
            id: doc.id,
            name: data.name,
            price: data.price,
            weight: data.weight,
            image: data.image,
            isFavorite: data.isFavorite ?? false,
            qty: data.qty ?? 0,
          };
        },
      );
    } catch (error) {
      console.error('❌ Error fetching featured products:', error);

      // 🔥 Clean Architecture rule:
      // Repository should NOT crash UI
      // Return empty list OR throw domain error

      return [];
    }
  }
}
