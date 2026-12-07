"use client";

import { useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { categories as initCats, products as initProducts } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { useSettings } from "@/context/SettingsContext";
import { Product, Category } from "@/types";
import { X, MapPin, Phone } from "lucide-react";

interface Branch {
  id: string;
  name: string;
  mapUrl: string;
  phone: string;
}

export default function HomePage() {
  const { settings } = useSettings();
  const [products, setProducts] = useState<Product[]>(initProducts);
  const [categories, setCategories] = useState<Category[]>(initCats);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [activeCat, setActiveCat] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [branchesOpen, setBranchesOpen] = useState(false);
  const [storeOpen, setStoreOpen] = useState(true);

  const load = () => {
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

  useEffect(() => {
    load();
    const onUp = () => load();
    window.addEventListener("rc_settings_updated", onUp);
    return () => window.removeEventListener("rc_settings_updated", onUp);
  }, []);

  const sortedCats = useMemo(
    () => [...categories].filter((c) => c.is_active).sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)),
    [categories]
  );

  const filtered = useMemo(() => {
    return products
      .filter((p) => p.is_available)
      .filter((p) => activeCat === "all" || p.category_id === activeCat)
      .filter((p) => !search || p.name.includes(search) || (p.description || "").includes(search))
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
  }, [products, activeCat, search]);

  const storeName = settings.store_name || "ركن الشوكولاتة";

  return (
    <div className="min-h-screen bg-[#FBF7F2]">
      <Header
        search={search}
        onSearch={setSearch}
        onOpenBranches={() => setBranchesOpen(true)}
      />

      {settings.top_text && (
        <div className="bg-[#D4AF37]/15 text-center text-sm py-2.5 px-4 text-[#3D2C2E] font-medium">
          {settings.top_text}
        </div>
      )}

      <section className="relative h-40 md:h-52 overflow-hidden">
        <img
          src={settings.hero_image || "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80"}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/90 via-[#2C1810]/35 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 p-4 md:p-6 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white">{storeName}</h2>
          </div>
          <span
            className={`shrink-0 text-xs font-bold px-3 py-1.5 rounded-full ${
              storeOpen ? "bg-green-500/90 text-white" : "bg-red-500/90 text-white"
            }`}
          >
            {storeOpen ? "مفتوح 🟢" : "مغلق 🔴"}
          </span>
        </div>
      </section>

      {!storeOpen && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 text-sm text-center py-2.5 px-4">
          عذراً، المطبخ مغلق حالياً. يمكنك تصفح المنيو فقط
        </div>
      )}

      <div className="sticky top-14 md:top-16 z-40 bg-[#FBF7F2]/95 backdrop-blur-md border-b border-[#E8D5A3]/40 shadow-sm">
        <div className="container mx-auto px-3 py-3.5 overflow-x-auto scrollbar-hide">
          <div className="flex gap-2.5 min-w-max">
            <button
              onClick={() => setActiveCat("all")}
              className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                activeCat === "all"
                  ? "bg-gradient-to-l from-[#2C1810] to-[#3D2C2E] text-white shadow-lg shadow-[#2C1810]/25"
                  : "bg-white text-[#3D2C2E] border border-[#E8D5A3]/60 shadow-sm hover:border-[#D4AF37]/50"
              }`}
            >
              الكل
            </button>
            {sortedCats.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCat(cat.id)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                  activeCat === cat.id
                    ? "bg-gradient-to-l from-[#2C1810] to-[#3D2C2E] text-white shadow-lg shadow-[#2C1810]/25"
                    : "bg-white text-[#3D2C2E] border border-[#E8D5A3]/60 shadow-sm hover:border-[#D4AF37]/50"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="container mx-auto px-3 py-4 pb-24">
        {filtered.length === 0 ? (
          <p className="text-center text-[#7A6568] py-20">لا توجد منتجات في هذا القسم</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map((p) => {
              const price = p.price_try || p.price;
              return (
                <article
                  key={p.id}
                  className="bg-white rounded-2xl border border-[#E8D5A3]/25 shadow-sm flex gap-3 p-3 hover:shadow-md transition-shadow"
                >
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-24 h-24 md:w-28 md:h-28 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                    <div>
                      <h3 className="font-bold text-[#2C1810] text-sm md:text-base line-clamp-1">{p.name}</h3>
                      {p.description && (
                        <p className="text-xs text-[#7A6568] mt-1 line-clamp-2">{p.description}</p>
                      )}
                    </div>
                    <p className="font-bold text-[#B8942D] text-sm mt-2">
                      {formatPrice(price, "TRY")}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {branches.length > 0 && (
          <section className="mt-10 mb-4">
            <h3 className="text-lg font-bold text-[#2C1810] mb-3 px-1">فروعنا</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {branches.map((b) => (
                <div key={b.id} className="bg-white rounded-2xl border border-[#E8D5A3]/30 p-4 shadow-sm">
                  <p className="font-bold text-[#2C1810]">{b.name}</p>
                  {b.phone && (
                    <a href={`tel:${b.phone}`} className="flex items-center gap-1.5 text-sm text-[#7A6568] mt-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#D4AF37]" /> {b.phone}
                    </a>
                  )}
                  {b.mapUrl && (
                    <a
                      href={b.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-[#B8942D] font-medium mt-2"
                    >
                      <MapPin className="w-3.5 h-3.5" /> فتح على الخريطة
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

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
                <p className="text-center text-[#7A6568] py-8 text-sm">لا توجد فروع بعد</p>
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

      <footer className="bg-[#2C1810] text-white/50 text-center text-xs py-5 px-4">
        <p>© {new Date().getFullYear()} {storeName}</p>
      </footer>

      <WhatsAppFloat />
    </div>
  );
}
