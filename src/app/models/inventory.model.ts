export enum StockStatus {
  InStock = 'In stock',
  LowStock = 'Low stock',
  OutOfStock = 'Out of stock'
}

export enum Category {
  Electronics = 'Electronics',
  Clothing = 'Clothing',
  Furniture = 'Furniture',
  Tools = 'Tools',
  Miscellaneous = 'Miscellaneous'
}

export interface InventoryItem {
  item_id?: number;
  item_name: string;
  category: string;
  quantity: number;
  price: number;
  supplier_name: string;
  stock_status: string;
  featured_item: number;
  special_note?: string;
}

export interface InventoryApiResponse {
  item_id: number;
  item_name: string;
  category: string;
  quantity: number;
  price: number;
  supplier_name: string;
  stock_status: string;
  featured_item: number;
  special_note: string;
}

export interface AddItemResponse {
  item_id?: number;
  item_name?: string;
  success?: boolean;
  message?: string;
}

export interface ApiError {
  error: string;
  message: string;
  status: number;
}
