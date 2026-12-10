export interface Category {
  id: string;
  name: string;
  image?: string;
  description?: string;
}
export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description?: string;
  price: number;
  image: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CartStore {
  items: CartItem[];
  ready: boolean;
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  increaseQuantity: (productId: string) => void;
  decreaseQuantity: (productId: string) => void;
  clearCart: () => void;
}
