export interface IUser {
  _id: string;
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
  createdAt: Date;
  updatedAt: Date;
}

export interface IProduct {
  _id: string;
  name: string;
  price: number;
  specs: string;
  description: string;
  image: string;
  stock: number;
  brand: string;
  category: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICartItem {
  _id: string;
  userId: string;
  productId: string | IProduct;
  quantity: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITransaction {
  _id: string;
  userId: string | IUser;
  items: {
    productId: string | IProduct;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  total: number;
  status: "pending" | "processing" | "completed" | "cancelled";
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };
  createdAt: Date;
  updatedAt: Date;
}
