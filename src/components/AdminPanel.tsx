"use client";

import { useState, useEffect } from "react";
import {
  X,
  Plus,
  Trash2,
  Image as ImageIcon,
  Phone,
  EyeOff,
  Eye,
  Key,
  Save,
  Upload,
  Package,
} from "lucide-react";
import { products as initialProducts, storeSettings as initialSettings } from "@/lib/mock-data";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const DEFAULT_PASSWORD = "0000";

export default function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [authenticated, setAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [settings, setSettings] = useState(initialSettings);
  const [activeTab, setActiveTab] = useState<"products" | "settings" | "password">("products");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const savedProducts = localStorage.getItem("rc_products");
      const savedSettings = localStorage.getItem("rc_settings");
      if (savedProducts) setProducts(JSON.parse(savedProducts));
      if (savedSettings) setSettings(JSON.parse(savedSettings));
      if (sessionStorage.getItem("rc_admin_auth") === "true") {
        setAuthenticated(true);
      }
    } catch {}
  }, []);

  const currentPassword =
    typeof window !== "undefined"
      ? localStorage.getItem("rc_admin_pass") || DEFAULT_PASSWORD
      : DEFAULT_PASSWORD;

  const handleLogin = () => {
    if (passwordInput === currentPassword) {
      setAuthenticated(true);
      sessionStorage.setItem("rc_admin_auth", "true");
      setPasswordInput("");
      toast.success("تم الدخول للوحة التحكم");
    } else {
      toast.error("كلمة المرور خاطئة");
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    sessionStorage.removeItem("rc_admin_auth");
    onClose();
  };

  const saveProducts = (list: Product[]) => {
    setProducts(list);
    localStorage.setItem("rc_products", JSON.stringify(list));
  };

  const saveSettings = (s: typeof settings) => {
    setSettings(s);
    localStorage.setItem("rc_settings", JSON.stringify(s));
  };

  const toggleProductVisibility = (id: string) => {
    const updated = products.map((p) =>
      p.id === id ? { ...p, is_available: !p.is_available } : p
    );
    saveProducts(updated);
    toast.success("تم تحديث حالة المنتج");
  };

  const deleteProduct = (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا المنتج؟")) return;
    saveProducts(products.filter((p) => p.id !== id));
    toast.success("تم حذف المنتج");
  };

  const addProduct = () => {
    const name = prompt("اسم المنتج الجديد:");
    if (!name?.trim()) return;
    const price = Number(prompt("السعر بالليرة السورية:") || "100000");
    const newProduct: Product = {
      id: `p${Date.now()}`,
      name: name.trim(),
      slug: name.trim().toLowerCase().replace(/\s+/g, "-"),
      description: "وصف المنتج",
      price,
      price_try: Math.round(price / 100),
      price_usd: +(price / 10000).toFixed(1),
      images: ["https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80"],
      category_id: "1",
      size: "وسط",
      servings: 10,
      flavors: ["فانيليا"],
      fillings: ["كريمة"],
      colors: ["أبيض"],
      is_available: true,
      is_featured: false,
      is_bestseller: false,
      has_custom_text: true,
      sort_order: products.length + 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    saveProducts([...products, newProduct]);
    toast.success("تم إضافة المنتج");
  };

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    productId?: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      if (productId) {
        const updated = products.map((p) =>
          p.id === productId ? { ...p, images: [dataUrl, ...p.images] } : p
        );
        saveProducts(updated);
        toast.success("تم إضافة صورة للمنتج");
      } else {
        saveSettings({ ...settings, hero_image: dataUrl });
        toast.success("تم تغيير صورة الموقع");
      }
    };
    reader.readAsDataURL(file);
  };

  const changePassword = () => {
    if (newPassword.length < 4) {
      toast.error("كلمة المرور يجب أن تكون 4 أحرف على الأقل");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("كلمتا المرور غير متطابقتين");
      return;
    }
    localStorage.setItem("rc_admin_pass", newPassword);
    setNewPassword("");
    setConfirmPassword("");
    toast.success("تم تغيير كلمة المرور");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
        <div className="bg-gradient-to-l from-[#2C2420] to-[#3D2C2E] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold">لوحة تحكم Rukn Al Chocolate</h2>
            <p className="text-xs text-white/60">إدارة المنتجات والإعدادات</p>
          </div>
          <button onClick={handleLogout} className="p-2 hover:bg-white/10 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!authenticated ? (
          <div className="p-8 flex flex-col items-center justify-center min-h-[280px]">
            <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mb-6">
              <Key className="w-8 h-8 text-gold" />
            </div>
            <h3 className="text-xl font-bold text-dark mb-2">أدخل كلمة المرور</h3>
            <p className="text-sm text-muted mb-6">للدخول إلى لوحة التحكم</p>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              className="input-luxury text-center text-lg tracking-widest max-w-[220px] mb-4"
              placeholder="••••"
              autoFocus
            />
            <button onClick={handleLogin} className="btn-primary px-10">
              دخول
            </button>
          </div>
        ) : (
          <>
            <div className="flex border-b border-gold-light/40 px-4">
              {[
                { id: "products" as const, label: "المنتجات", icon: Package },
                { id: "settings" as const, label: "الإعدادات", icon: ImageIcon },
                { id: "password" as const, label: "كلمة المرور", icon: Key },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? "border-gold text-gold"
                      : "border-transparent text-muted hover:text-dark"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="overflow-y-auto p-5 flex-1">
              {activeTab === "products" && (
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-dark">المنتجات ({products.length})</h3>
                    <button onClick={addProduct} className="btn-primary text-sm py-2 px-4">
                      <Plus className="w-4 h-4" />
                      إضافة منتج
                    </button>
                  </div>

                  <div className="space-y-3">
                    {products.map((p) => (
                      <div
                        key={p.id}
                        className={`flex items-center gap-3 p-3 rounded-2xl border ${
                          p.is_available ? "bg-white border-gold-light/40" : "bg-gray-50 border-gray-200 opacity-70"
                        }`}
                      >
                        <img src={p.images[0]} alt="" className="w-14 h-14 rounded-xl object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-dark truncate">{p.name}</p>
                          <p className="text-sm text-gold">{formatPrice(p.price)}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <label className="p-2 rounded-lg hover:bg-cream cursor-pointer" title="إضافة صورة">
                            <Upload className="w-4 h-4 text-gold" />
                            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, p.id)} />
                          </label>
                          <button onClick={() => toggleProductVisibility(p.id)} className="p-2 rounded-lg hover:bg-cream" title={p.is_available ? "إخفاء المنتج" : "إظهار المنتج"}>
                            {p.is_available ? <Eye className="w-4 h-4 text-green-600" /> : <EyeOff className="w-4 h-4 text-muted" />}
                          </button>
                          <button onClick={() => deleteProduct(p.id)} className="p-2 rounded-lg hover:bg-red-50" title="حذف">
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "settings" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-dark mb-3 flex items-center gap-2">
                      <ImageIcon className="w-5 h-5 text-gold" />
                      صورة الموقع (Hero)
                    </h3>
                    <div className="flex items-center gap-4">
                      <img src={settings.hero_image} alt="Hero" className="w-32 h-20 object-cover rounded-xl border" />
                      <div className="space-y-2">
                        <label className="btn-secondary text-sm py-2 px-4 cursor-pointer inline-flex">
                          <Upload className="w-4 h-4" />
                          تغيير الصورة
                          <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e)} />
                        </label>
                        <button
                          onClick={() => {
                            saveSettings({
                              ...settings,
                              hero_image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1600&q=80",
                            });
                            toast.success("تم إعادة الصورة الافتراضية");
                          }}
                          className="block text-sm text-muted hover:text-red-500"
                        >
                          حذف / إعادة افتراضي
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-dark mb-3 flex items-center gap-2">
                      <Phone className="w-5 h-5 text-gold" />
                      أرقام التواصل
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm mb-1">رقم واتساب</label>
                        <input
                          type="text"
                          value={settings.whatsapp_number}
                          onChange={(e) => saveSettings({ ...settings, whatsapp_number: e.target.value })}
                          className="input-luxury"
                          placeholder="9639xxxxxxxx"
                        />
                      </div>
                      <div>
                        <label className="block text-sm mb-1">رقم الهاتف</label>
                        <input
                          type="text"
                          value={settings.phone_numbers[0] || ""}
                          onChange={(e) => saveSettings({ ...settings, phone_numbers: [e.target.value] })}
                          className="input-luxury"
                          placeholder="+963 11 xxx xxxx"
                        />
                      </div>
                    </div>
                  </div>

                  <button onClick={() => toast.success("تم حفظ الإعدادات")} className="btn-primary">
                    <Save className="w-4 h-4" />
                    حفظ الإعدادات
                  </button>
                </div>
              )}

              {activeTab === "password" && (
                <div className="max-w-sm space-y-4">
                  <h3 className="font-bold text-dark mb-2">تغيير كلمة مرور اللوحة</h3>
                  <div>
                    <label className="block text-sm mb-1">كلمة المرور الجديدة</label>
                    <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="input-luxury" placeholder="••••" />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">تأكيد كلمة المرور</label>
                    <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="input-luxury" placeholder="••••" />
                  </div>
                  <button onClick={changePassword} className="btn-primary">
                    <Key className="w-4 h-4" />
                    تغيير كلمة المرور
                  </button>
                  <p className="text-xs text-muted mt-4">
                    كلمة المرور الحالية الافتراضية: <strong>0000</strong>
                  </p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
