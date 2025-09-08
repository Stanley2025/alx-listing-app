export interface Property {
  id: string;
  name: string;
  image: string;
  rating: number;
  address: {
    city: string;
    country: string;
  };
  price: number;
}