export interface Category {
  id: string;
  name: string;
  name_en?: string;
  slug: string;
  image_url?: string;
  description?: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  price_try?: number;
  price_usd?: number;
  discount_price?: number | null;
  discount_price_try?: number | null;
  discount_price_usd?: number | null;
  images: string[];
  category_id: string;
  category?: Category;
  size?: string;
  weight?: string;
  servings?: number;
  flavors: string[];
  fillings: string[];
  colors: string[];
  is_available: boolean;
  is_featured: boolean;
  is_bestseller: boolean;
  has_custom_text: boolean;
  sort_order?: number;
  addons?: Addon[];
  created_at: string;
  updated_at: string;
}

export interface Addon {
  id: string;
  name: string;
  price: number;
  price_try?: number;
  price_usd?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedFlavor?: string;
  selectedFilling?: string;
  selectedColor?: string;
  customText?: string;
  selectedAddons: Addon[];
  pickupDate?: string;
  notes?: string;
}

export interface StoreSettings {
  store_name: string;
  logo_url?: string;
  hero_image?: string;
  whatsapp_number: string;
  phone_numbers: string[];
  address: string;
  working_hours: string;
  delivery_fee: number;
  delivery_fee_try?: number;
  delivery_fee_usd?: number;
  closed_days: string[];
  about_text?: string;
  currency_default?: "SYP" | "TRY" | "USD";
}

export interface Review {
  id: string;
  customer_name: string;
  rating: number;
  comment: string;
  product_id?: string;
  is_approved: boolean;
  created_at: string;
}
