import { Category, Product, Review, StoreSettings } from "@/types";

export const storeSettings: StoreSettings = {
  store_name: "كاب كيك | Cap Keke",
  logo_url: "/logo.png",
  hero_image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1600&q=80",
  whatsapp_number: "963900000000",
  phone_numbers: ["+963 11 123 4567"],
  address: "دمشق - شارع أبو رمانة",
  working_hours: "يومياً من 10 صباحاً حتى 10 مساءً",
  delivery_fee: 15000,
  closed_days: [],
  about_text: "نحن متخصصون في صناعة قوالب الكيك الفاخرة حسب الطلب بأجود المكونات وأرقى التصاميم.",
};

export const categories: Category[] = [
  { id: "1", name: "قوالب أعياد الميلاد", slug: "birthday", sort_order: 1, is_active: true, created_at: new Date().toISOString(), image_url: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&q=80" },
  { id: "2", name: "قوالب الأطفال", slug: "kids", sort_order: 2, is_active: true, created_at: new Date().toISOString(), image_url: "https://images.unsplash.com/photo-1558636508-fd2b220d0c87?w=600&q=80" },
  { id: "3", name: "قوالب الأعراس والخطوبة", slug: "wedding", sort_order: 3, is_active: true, created_at: new Date().toISOString(), image_url: "https://images.unsplash.com/photo-1535254973040-607b474d7f5a?w=600&q=80" },
  { id: "4", name: "قوالب التخرج", slug: "graduation", sort_order: 4, is_active: true, created_at: new Date().toISOString(), image_url: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80" },
  { id: "5", name: "قوالب المناسبات", slug: "occasions", sort_order: 5, is_active: true, created_at: new Date().toISOString(), image_url: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80" },
  { id: "6", name: "القوالب الفاخرة", slug: "luxury", sort_order: 6, is_active: true, created_at: new Date().toISOString(), image_url: "https://images.unsplash.com/photo-1621303837174-89787a7d2398?w=600&q=80" },
  { id: "7", name: "القوالب الكلاسيكية", slug: "classic", sort_order: 7, is_active: true, created_at: new Date().toISOString(), image_url: "https://images.unsplash.com/photo-1571115177098-24ec42e061d4?w=600&q=80" },
];

export const products: Product[] = [
  {
    id: "p1", name: "كيكة الشوكولاتة الفاخرة", slug: "chocolate-luxury",
    description: "كيكة شوكولاتة غنية بطبقات متعددة من الجناش والكراميل.",
    price: 185000, discount_price: 165000,
    images: ["https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80"],
    category_id: "6", size: "وسط", weight: "1.8 كغ", servings: 12,
    flavors: ["شوكولاتة بلجيكية", "شوكولاتة بيضاء"], fillings: ["جناش شوكولاتة", "كراميل مملح"], colors: ["بني", "ذهبي"],
    is_available: true, is_featured: true, is_bestseller: true, has_custom_text: true,
    addons: [{ id: "a1", name: "شموع فاخرة", price: 15000 }],
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
  },
  {
    id: "p2", name: "تورتة أعياد الميلاد الوردية", slug: "birthday-pink",
    description: "تورتة ناعمة بطبقات فانيليا وكريمة زبدية وردية.",
    price: 145000,
    images: ["https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80"],
    category_id: "1", size: "كبير", weight: "2.2 كغ", servings: 16,
    flavors: ["فانيليا", "فراولة"], fillings: ["كريمة زبدية", "مربى فراولة"], colors: ["وردي", "أبيض"],
    is_available: true, is_featured: true, is_bestseller: true, has_custom_text: true,
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
  },
  {
    id: "p3", name: "كيكة الزفاف الكلاسيكية", slug: "wedding-classic",
    description: "كيكة زفاف متعددة الطوابق بتصميم كلاسيكي أنيق.",
    price: 450000,
    images: ["https://images.unsplash.com/photo-1535254973040-607b474d7f5a?w=800&q=80"],
    category_id: "3", size: "3 طوابق", weight: "5 كغ", servings: 40,
    flavors: ["فانيليا", "لوز"], fillings: ["كريمة زبدية"], colors: ["أبيض", "ذهبي"],
    is_available: true, is_featured: true, is_bestseller: false, has_custom_text: true,
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
  },
  {
    id: "p4", name: "كيكة أطفال كرتونية", slug: "kids-cartoon",
    description: "كيكة ممتعة بتصاميم كرتونية محببة للأطفال.",
    price: 125000, discount_price: 110000,
    images: ["https://images.unsplash.com/photo-1558636508-fd2b220d0c87?w=800&q=80"],
    category_id: "2", size: "وسط", weight: "1.5 كغ", servings: 10,
    flavors: ["شوكولاتة", "فانيليا"], fillings: ["كريمة", "شوكولاتة"], colors: ["أزرق", "وردي"],
    is_available: true, is_featured: false, is_bestseller: true, has_custom_text: true,
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
  },
];

export const reviews: Review[] = [
  { id: "r1", customer_name: "سارة أحمد", rating: 5, comment: "الكيكة كانت رائعة جداً والتصميم فاق التوقعات!", is_approved: true, created_at: new Date().toISOString() },
  { id: "r2", customer_name: "محمد علي", rating: 5, comment: "طعم الشوكولاتة لا يُقاوم والتوصيل كان في الموعد.", is_approved: true, created_at: new Date().toISOString() },
  { id: "r3", customer_name: "نور الهدى", rating: 4, comment: "تصميم جميل جداً وجودة عالية.", is_approved: true, created_at: new Date().toISOString() },
];
