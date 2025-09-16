export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  spiceLevel: 'Mild' | 'Medium' | 'Hot';
  servingSize: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'preparing' | 'cooking' | 'ready' | 'delivered';
  customerInfo: CustomerInfo;
  orderTime: string;
  estimatedTime: number;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  address: string;
  email?: string;
}