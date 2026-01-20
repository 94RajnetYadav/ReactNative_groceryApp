export interface Product {
  id: string;
  name: string;
  price: number;
  weight: string;
  image: String;
  isFavorite: boolean;
  qty: number;
}

export interface Categories {
  id: string;
  title: string;
  icon: String;
}
