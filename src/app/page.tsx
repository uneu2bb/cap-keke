"use client";

import { useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { categories as initCats, products as initProducts } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useSettings } from "@/context/SettingsContext";
import { Product, Category } from "@/types";
import { Plus, Minus, X, MapPin, Phone, ShoppingBag, Check } from "lucide-react";
import toast from "react-hot-toast";

interface Branch {
  id: string;
  name: string;
  mapUrl: string;
  phone: string;
}

export default function HomePage() {
  const { settings } = useSettings();
  const { items, addItem, removeItem, updateQuantity, subtotal, totalItems, clearCart } = useCart();
  const [products, setProducts] = useState<Product[]>(initProducts);
  const [categories, setCategories] = useState<Category[]>(initCats);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [activeCat, setActiveCat] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [branchesOpen, setBranchesOpen] = useState(false);
  const [storeOpen, setStoreOpen] = useState(true);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    try {
      const sp = localStorage.getItem("rc_products");
      const sc = localStorage.getItem("rc_categories");
      const sb = localStorage.getItem("rc_branches");
      const so = localStorage.getItem("rc_store_open");
      if (sp) setProducts(JSON.parse(sp));
      if (sc) setCategories(JSON.parse(sc));
      if (sb) setBranches(JSON.parse(sb));
      if (so !== null) setStoreOpen(so === "true");
    } catch {}
  }, []);

  useEffect(() => {
    const refresh = () => {
      try {
        const sp = localStorage.getItem("rc_products");
        const sc = localStorage.getItem("rc_categories");
        const sb = localStorage.getItem("rc_branches");
        const so = localStorage.getItem("rc_store_open");
        if (sp) setProducts(JSON.parse(sp));
        if (sc) setCategories(JSON.parse(sc));
        if (sb) setBranches(JSON.parse(sb));
        if (so !== null) setStoreOpen(so === "true");
      } catch {}
    };
    window.addEventListener("rc_settings_updated", refresh);
    return () => window.removeEventListener("rc_settings_updated", refresh);
  }, []);

  const sortedCats = useMemo(
    () => [...categories].filter((c) => c.is_active).sort((a, b) => a.sort_order - b.sort_order),
    [categories]
  );

  const filtered = useMemo(() => {
    return products
      .filter((p) => p.is_available)
      .filter((p) => activeCat === "all" || p.category_id === activeCat)
      .filter((p) => !search || p.name.includes(search) || p.description?.includes(search))
      .sort((a, b) => a.sort_order - b.sort_order);
  }, [products, activeCat, search]);

  const wa = (settings.whatsapp_number || "").replace(/[^\d]/g, "");

  const handleAdd = (p: Product) => {
    addItem({
      product: p,
      quantity: 1,
      selectedFlavor: p.flavors[0] || "",
      selectedFilling: p.fillings[0] || "",
      selectedColor: p.colors[0] || "",
      selectedAddons: [],
    });
    toast.success(`تمت إضافة ${p.name}`);
  };

  const sendOrder = () => {
    if (!customerName.trim() || !customerPhone.trim()) {
      toast.error("أدخل الاسم ورقم الهاتف");
      return;
    }
    if (items.length === 0) {
      toast.error("السلة فارغة");
      return;
    }
    if (!wa) {
      toast.error("رقم الواتساب غير مضبوط — اضبطه من لوحة التحكم");
      return;
    }
    if (!storeOpen) {
      toast.error("المحل مغلق حالياً");
      return;
    }

    let msg = `🍫 *طلب من ${settings.store_name || "ركن الشوكولاتة"}*\n\n`;
    msg += `👤 ${customerName}\n📱 ${customerPhone}\n\n`;
    msg += `*الطلب:*\n`;
    items.forEach((it, i) => {
      const price = it.product.price_try || it.product.price;
      msg += `${i + 1}. ${it.product.name} × ${it.quantity} = ${formatPrice(price * it.quantity, "TRY")}\n`;
    });
    msg += `\n*المجموع: ${formatPrice(subtotal, "TRY")}*`;
    if (notes) msg += `\n\n📝 ${notes}`;

    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(msg)}`, "_blank");
    clearCart();
    setCartOpen(false);
    setCustomerName("");
    setCustomerPhone("");
    setNotes("");
    toast.success("تم إرسال الطلب");
  };

  return (
    <div className="min-h-screen bg-[#FBF7F2]">
      <Header
        search={search}
        onSearch={setSearch}
        onOpenCart={() => setCartOpen(true)}
        onOpenBranches={() => setBranchesOpen(true)}
      />

      {settings.top_text && (
        <div className="bg-[#D4AF37]/15 text-center text-sm py-2 px-4 text-[#3D2C2E]">
          {settings.top_text}
        </div>
      )}

      <section className="relative h-44 md:h-56 overflow-hidden">
        <img
          src={settings.hero_image || "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80"}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/90 via-[#2C1810]/40 to-transparent" />
        <div className="absolute bottom-0 right-0 left-0 p-4 md:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white">
                {settings.store_name || "ركن الشوكولاتة"}
              </h2>
              <p className="text-white/70 text-sm mt-0.5">
                {settings.about_text || "قائمة مميزة من الحلويات والقهوة الفاخرة"}
              </p>
            </div>
            <span
              className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                storeOpen ? "bg-green-500/90 text-white" : "bg-red-500/90 text-white"
              }`}
            >
              {storeOpen ? "مفتوح 🟢" : "مغلق 🔴"}
            </span>
          </div>
        </div>
      </section>

      {!storeOpen && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 text-sm text-center py-2.5 px-4">
          عذراً، المطبخ مغلق حالياً ولا يستقبل طلبات جديدة. يمكنك تصفح المنيو فقط
        </div>
      )}

      <div className="sticky top-14 md:top-16 z-40 bg-[#FBF7F2]/95 backdrop-blur-sm border-b border-[#E8D5A3]/40">
        <div className="container mx-auto px-2 py-2.5 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            <button
              onClick={() => setActiveCat("all")}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeCat === "all"
                  ? "bg-[#2C1810] text-white shadow-md"
                  : "bg-white text-[#3D2C2E] border border-[#E8D5A3]/60"
              }`}
            >
              الكل
            </button>
            {sortedCats.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCat(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  activeCat === cat.id
                    ? "bg-[#2C1810] text-white shadow-md"
                    : "bg-white text-[#3D2C2E] border border-[#E8D5A3]/60"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="container mx-auto px-3 py-4 pb-28">
        {filtered.length === 0 ? (
          <p className="text-center text-muted py-16">لا توجد منتجات في هذا القسم</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map((p) => {
              const price = p.price_try || p.price;
              return (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E8D5A3]/30 flex gap-3 p-3 hover:shadow-md transition-shadow"
                >
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-24 h-24 md:w-28 md:h-28 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col">
                    <h3 className="font-bold text-[#2C1810] text-sm md:text-base line-clamp-1">{p.name}</h3>
                    {p.description && (
                      <p className="text-xs text-[#7A6568] mt-0.5 line-clamp-2 flex-1">{p.description}</p>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-[#B8942D] text-sm">
                        {formatPrice(price, "TRY")}
                      </span>
                      <button
                        onClick={() => handleAdd(p)}
                        disabled={!storeOpen}
                        className="w-9 h-9 rounded-full bg-[#2C1810] text-white flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#2C1810] transition-colors disabled:opacity-40"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {totalItems > 0 && (
        <button
          onClick={() => setCartOpen(true)}
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 bg-[#2C1810] text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-3 hover:scale-105 transition-transform"
        >
          <ShoppingBag className="w-5 h-5" />
          <span className="font-medium">{totalItems} عنصر</span>
          <span className="bg-[#D4AF37] text-[#2C1810] text-sm font-bold px-2.5 py-0.5 rounded-full">
            {formatPrice(subtotal, "TRY")}
          </span>
        </button>
      )}

      {cartOpen && (
        <div className="fixed inset-0 z-[90] flex justify-end">
          <div className="absolute inset-0 bg-black/50" onClick={() => setCartOpen(false)} />
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
            <div className="bg-[#2C1810] text-white px-5 py-4 flex items-center justify-between">
              <h2 className="font-bold text-lg">سلة المشتريات</h2>
              <button onClick={() => setCartOpen(false)} className="p-1.5 hover:bg-white/10 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <p className="text-center text-muted py-12">السلة فارغة</p>
              ) : (
                items.map((it, idx) => {
                  const price = it.product.price_try || it.product.price;
                  return (
                    <div key={idx} className="flex gap-3 p-3 rounded-2xl border border-[#E8D5A3]/40">
                      <img src={it.product.images[0]} alt="" className="w-16 h-16 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{it.product.name}</p>
                        <p className="text-[#B8942D] text-sm font-bold mt-0.5">
                          {formatPrice(price * it.quantity, "TRY")}
                        </p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <button onClick={() => updateQuantity(idx, it.quantity - 1)} className="w-7 h-7 rounded-full border flex items-center justify-center">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-bold w-5 text-center">{it.quantity}</span>
                          <button onClick={() => updateQuantity(idx, it.quantity + 1)} className="w-7 h-7 rounded-full border flex items-center justify-center">
                            <Plus className="w-3 h-3" />
                          </button>
                          <button onClick={() => removeItem(idx)} className="mr-auto text-red-400 text-xs">حذف</button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t p-4 space-y-3 bg-[#FBF7F2]">
                {!storeOpen && (
                  <p className="text-xs text-amber-700 bg-amber-50 p-2 rounded-xl text-center">
                    المطبخ مغلق — يمكنك التصفح فقط
                  </p>
                )}
                <div>
                  <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="اسمك *" className="input-luxury text-sm mb-2" />
                  <input value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="رقم الهاتف *" className="input-luxury text-sm mb-2" dir="ltr" />
                  <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="ملاحظات (اختياري)" className="input-luxury text-sm min-h-[60px]" />
                </div>
                <div className="flex justify-between font-bold text-lg">
                  <span>المجموع</span>
                  <span className="text-[#B8942D]">{formatPrice(subtotal, "TRY")}</span>
                </div>
                <button onClick={sendOrder} disabled={!storeOpen} className="w-full btn-primary disabled:opacity-50">
                  <Check className="w-5 h-5" />
                  تأكيد وإرسال عبر واتساب
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {branchesOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/50" onClick={() => setBranchesOpen(false)}>
          <div className="bg-white rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="bg-[#2C1810] text-white px-5 py-4 flex items-center justify-between">
              <h2 className="font-bold">فروعنا</h2>
              <button onClick={() => setBranchesOpen(false)} className="p-1.5 hover:bg-white/10 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 space-y-3 max-h-[60vh] overflow-y-auto">
              {branches.length === 0 ? (
                <p className="text-center text-muted py-8 text-sm">لا توجد فروع مضافة بعد</p>
              ) : (
                branches.map((b) => (
                  <div key={b.id} className="p-4 rounded-2xl border border-[#E8D5A3]/50 space-y-1">
                    <p className="font-bold text-[#2C1810]">{b.name}</p>
                    {b.phone && (
                      <a href={`tel:${b.phone}`} className="flex items-center gap-1.5 text-sm text-[#7A6568]">
                        <Phone className="w-3.5 h-3.5" /> {b.phone}
                      </a>
                    )}
                    {b.mapUrl && (
                      <a href={b.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-[#B8942D] font-medium">
                        <MapPin className="w-3.5 h-3.5" /> فتح على الخريطة
                      </a>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      <footer className="bg-[#2C1810] text-white/60 text-center text-xs py-6 px-4 mt-8">
        {(settings.bottom_text || settings.about_text) && (
          <p className="mb-2 text-white/80 whitespace-pre-wrap">{settings.bottom_text || settings.about_text}</p>
        )}
        <p>© {new Date().getFullYear()} {settings.store_name || "ركن الشوكولاتة"}</p>
      </footer>

      <WhatsAppFloat />
    </div>
  );
}
