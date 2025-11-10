
export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  brand: string;
  stock: number;
  rating: number;
  reviewCount: number;
  image: string;
  imageHint?: string;
};

export type CartItem = {
  id: string;
  name:string;
  price: number;
  image: string;
  quantity: number;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role?: string;
};

export type ShippingAddress = {
  name: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
};
