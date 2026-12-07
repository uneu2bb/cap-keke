import { Category, Product, Review, StoreSettings } from "@/types";

export const storeSettings: StoreSettings = {
  store_name: "ركن الشوكولاتة",
  logo_url: "/logo.png",
  hero_image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80",
  whatsapp_number: "",
  phone_numbers: [],
  address: "",
  working_hours: "يومياً من 9 صباحاً حتى 12 مساءً",
  delivery_fee: 50,
  delivery_fee_try: 50,
  delivery_fee_usd: 1.5,
  closed_days: [],
  about_text: "أجود الحلويات والقهوة",
  currency_default: "TRY",
};

export const categories: Category[] = [
  { id: "1", name: "الكيك والتورتات", slug: "cakes", sort_order: 1, is_active: true, created_at: new Date().toISOString(), image_url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80" },
  { id: "2", name: "الحلويات الشرقية", slug: "eastern", sort_order: 2, is_active: true, created_at: new Date().toISOString(), image_url: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=600&q=80" },
  { id: "3", name: "الحلويات الغربية", slug: "western", sort_order: 3, is_active: true, created_at: new Date().toISOString(), image_url: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80" },
  { id: "4", name: "الآيس كريم", slug: "icecream", sort_order: 4, is_active: true, created_at: new Date().toISOString(), image_url: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&q=80" },
  { id: "5", name: "القهوة الساخنة", slug: "hot-coffee", sort_order: 5, is_active: true, created_at: new Date().toISOString(), image_url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80" },
  { id: "6", name: "القهوة الباردة", slug: "cold-coffee", sort_order: 6, is_active: true, created_at: new Date().toISOString(), image_url: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80" },
  { id: "7", name: "المشروبات الباردة", slug: "cold-drinks", sort_order: 7, is_active: true, created_at: new Date().toISOString(), image_url: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80" },
  { id: "8", name: "العصائر", slug: "juices", sort_order: 8, is_active: true, created_at: new Date().toISOString(), image_url: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=600&q=80" },
];

export const products: Product[] = [
  { id: "p1", name: "كيكة الشوكولاتة البلجيكية", slug: "belgian-chocolate-cake", description: "كيكة شوكولاتة غنية بطبقات جناش وكراميل", price: 1850, price_try: 1850, price_usd: 55, images: ["https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80"], category_id: "1", size: "وسط", servings: 8, flavors: ["شوكولاتة"], fillings: ["جناش"], colors: ["بني"], is_available: true, is_featured: true, is_bestseller: true, has_custom_text: false, sort_order: 1, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "p2", name: "تشيز كيك فراولة", slug: "strawberry-cheesecake", description: "تشيز كيك كريمي مع طبقة فراولة طازجة", price: 1450, price_try: 1450, price_usd: 43, images: ["https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800&q=80"], category_id: "1", size: "وسط", servings: 6, flavors: ["فراولة"], fillings: ["جبن"], colors: ["أحمر"], is_available: true, is_featured: true, is_bestseller: true, has_custom_text: false, sort_order: 2, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "p3", name: "بقلاوة بالفستق", slug: "pistachio-baklava", description: "بقلاوة مقرمشة محشوة بالفستق الحلبي", price: 280, price_try: 280, price_usd: 8, images: ["https://images.unsplash.com/photo-1519676867240-f03562e64548?w=800&q=80"], category_id: "2", size: "قطعة", servings: 1, flavors: ["فستق"], fillings: ["فستق"], colors: ["ذهبي"], is_available: true, is_featured: false, is_bestseller: true, has_custom_text: false, sort_order: 3, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "p4", name: "كنافة نابلسية", slug: "kunafa", description: "كنافة طازجة بالجبن والقطر", price: 320, price_try: 320, price_usd: 9.5, images: ["https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&q=80"], category_id: "2", size: "حصة", servings: 1, flavors: ["جبن"], fillings: ["جبن"], colors: ["برتقالي"], is_available: true, is_featured: true, is_bestseller: false, has_custom_text: false, sort_order: 4, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "p5", name: "تيراميسو", slug: "tiramisu", description: "تيراميسو إيطالي كلاسيكي بالماسكاربوني", price: 180, price_try: 180, price_usd: 5.5, images: ["https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80"], category_id: "3", size: "كوب", servings: 1, flavors: ["قهوة"], fillings: ["ماسكاربوني"], colors: ["بني"], is_available: true, is_featured: false, is_bestseller: true, has_custom_text: false, sort_order: 5, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "p6", name: "آيس كريم فانيليا", slug: "vanilla-ice-cream", description: "آيس كريم فانيليا طبيعي كريمي", price: 90, price_try: 90, price_usd: 2.7, images: ["https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=800&q=80"], category_id: "4", size: "كوب", servings: 1, flavors: ["فانيليا"], fillings: [], colors: ["أبيض"], is_available: true, is_featured: false, is_bestseller: false, has_custom_text: false, sort_order: 6, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "p7", name: "قهوة تركية", slug: "turkish-coffee", description: "قهوة تركية أصيلة مع الهيل", price: 60, price_try: 60, price_usd: 1.8, images: ["https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80"], category_id: "5", size: "فنجان", servings: 1, flavors: ["هيل"], fillings: [], colors: ["بني"], is_available: true, is_featured: true, is_bestseller: true, has_custom_text: false, sort_order: 7, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "p8", name: "لاتيه", slug: "latte", description: "قهوة إسبريسو مع حليب مبخر", price: 85, price_try: 85, price_usd: 2.5, images: ["https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80"], category_id: "5", size: "كوب", servings: 1, flavors: ["إسبريسو"], fillings: [], colors: ["بني"], is_available: true, is_featured: false, is_bestseller: true, has_custom_text: false, sort_order: 8, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "p9", name: "آيس لاتيه", slug: "iced-latte", description: "لاتيه مثلج منعش", price: 95, price_try: 95, price_usd: 2.8, images: ["https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=800&q=80"], category_id: "6", size: "كوب", servings: 1, flavors: ["إسبريسو"], fillings: [], colors: ["بني"], is_available: true, is_featured: false, is_bestseller: false, has_custom_text: false, sort_order: 9, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "p10", name: "عصير برتقال طازج", slug: "orange-juice", description: "عصير برتقال معصور طازج", price: 70, price_try: 70, price_usd: 2.1, images: ["https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=800&q=80"], category_id: "8", size: "كوب", servings: 1, flavors: ["برتقال"], fillings: [], colors: ["برتقالي"], is_available: true, is_featured: false, is_bestseller: false, has_custom_text: false, sort_order: 10, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
];

export const reviews: Review[] = [];
