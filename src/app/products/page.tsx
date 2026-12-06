"use client";

import { useState, useMemo } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Link from "next/link";
import { categories, products } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { Search, Filter } from "lucide-react";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.includes(search) || p.description.includes(search);
      const matchesCat = !selectedCategory || categories.find((c) => c.id === p.category_id)?.slug === selectedCategory;
      return matchesSearch && matchesCat && p.is_available;
    });
  }, [search, selectedCategory]);

  return (
    <>
      <Header />
      <main className="min-h-screen">
        <div className="bg-gradient-to-l from-gold/10 via-pink-soft to-cream py-12 md:py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-dark mb-3">قوالب الكيك</h1>
            <p className="text-muted">تصفح مجموعتنا الفاخرة من القوالب حسب الطلب</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-64 shrink-0">
              <div className="card-luxury p-5 sticky top-24">
                <h3 className="font-bold text-dark mb-4 flex items-center gap-2"><Filter className="w-4 h-4" /> التصنيفات</h3>
                <div className="space-y-2">
                  <button onClick={() => setSelectedCategory(null)} className={`w-full text-right px-3 py-2 rounded-xl text-sm transition-colors ${!selectedCategory ? "bg-gold/10 text-gold font-medium" : "hover:bg-cream"}`}>
                    الكل
                  </button>
                  {categories.map((cat) => (
                    <button key={cat.id} onClick={() => setSelectedCategory(cat.slug)} className={`w-full text-right px-3 py-2 rounded-xl text-sm transition-colors ${selectedCategory === cat.slug ? "bg-gold/10 text-gold font-medium" : "hover:bg-cream"}`}>
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            <div className="flex-1">
              <div className="relative mb-6">
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="ابحث عن قالب..." className="input-luxury pr-12" />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((product) => (
                  <Link key={product.id} href={`/products/${product.slug}`} className="card-luxury overflow-hidden group">
                    <div className="aspect-square relative overflow-hidden">
                      <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      {product.discount_price && <span className="absolute top-3 right-3 bg-rose text-white text-xs font-bold px-3 py-1 rounded-full">خصم</span>}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-dark mb-1 line-clamp-1 group-hover:text-gold transition-colors">{product.name}</h3>
                      <p className="text-sm text-muted mb-3">{product.servings} أشخاص · {product.size}</p>
                      <div className="flex items-center gap-2">
                        {product.discount_price ? (
                          <>
                            <span className="font-bold text-gold">{formatPrice(product.discount_price)}</span>
                            <span className="text-sm text-muted line-through">{formatPrice(product.price)}</span>
                          </>
                        ) : (
                          <span className="font-bold text-gold">{formatPrice(product.price)}</span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {filtered.length === 0 && (
                <div className="text-center py-16 text-muted">لا توجد منتجات مطابقة</div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
