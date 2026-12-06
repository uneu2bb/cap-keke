"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Link from "next/link";
import { products } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { ShoppingBag, Minus, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = products.find((p) => p.slug === slug);
  const { addItem } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [flavor, setFlavor] = useState(product?.flavors[0] || "");
  const [filling, setFilling] = useState(product?.fillings[0] || "");
  const [color, setColor] = useState(product?.colors[0] || "");
  const [customText, setCustomText] = useState("");

  if (!product) {
    return (
      <>
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">المنتج غير موجود</h1>
          <Link href="/products" className="btn-primary">العودة للمنتجات</Link>
        </div>
        <Footer />
      </>
    );
  }

  const basePrice = product.discount_price || product.price;
  const total = basePrice * quantity;

  const handleAddToCart = () => {
    addItem({
      product,
      quantity,
      selectedFlavor: flavor,
      selectedFilling: filling,
      selectedColor: color,
      customText: customText || undefined,
      selectedAddons: [],
    });
  };

  return (
    <>
      <Header />
      <main className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <nav className="text-sm text-muted mb-6">
            <Link href="/" className="hover:text-gold">الرئيسية</Link>
            <span className="mx-2">/</span>
            <Link href="/products" className="hover:text-gold">القوالب</Link>
            <span className="mx-2">/</span>
            <span className="text-dark">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="aspect-square rounded-3xl overflow-hidden">
              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-dark mb-3">{product.name}</h1>
              <p className="text-muted mb-6 leading-relaxed">{product.description}</p>

              <div className="flex items-center gap-3 mb-6">
                {product.discount_price ? (
                  <>
                    <span className="text-3xl font-bold text-gold">{formatPrice(product.discount_price)}</span>
                    <span className="text-lg text-muted line-through">{formatPrice(product.price)}</span>
                  </>
                ) : (
                  <span className="text-3xl font-bold text-gold">{formatPrice(product.price)}</span>
                )}
              </div>

              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-sm font-medium mb-2">النكهة</label>
                  <div className="flex flex-wrap gap-2">
                    {product.flavors.map((f) => (
                      <button key={f} onClick={() => setFlavor(f)} className={`px-4 py-2 rounded-full text-sm border-2 transition-all ${flavor === f ? "border-gold bg-gold/10 text-gold" : "border-gold-light"}`}>{f}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">الحشوة</label>
                  <div className="flex flex-wrap gap-2">
                    {product.fillings.map((f) => (
                      <button key={f} onClick={() => setFilling(f)} className={`px-4 py-2 rounded-full text-sm border-2 transition-all ${filling === f ? "border-gold bg-gold/10 text-gold" : "border-gold-light"}`}>{f}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">اللون</label>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((c) => (
                      <button key={c} onClick={() => setColor(c)} className={`px-4 py-2 rounded-full text-sm border-2 transition-all ${color === c ? "border-gold bg-gold/10 text-gold" : "border-gold-light"}`}>{c}</button>
                    ))}
                  </div>
                </div>
                {product.has_custom_text && (
                  <div>
                    <label className="block text-sm font-medium mb-2">كتابة على الكيك</label>
                    <input type="text" value={customText} onChange={(e) => setCustomText(e.target.value)} className="input-luxury" placeholder="مثال: عيد ميلاد سعيد" maxLength={40} />
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium mb-2">الكمية</label>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 rounded-full border border-gold-light flex items-center justify-center"><Minus className="w-4 h-4" /></button>
                    <span className="font-bold text-lg w-8 text-center">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 rounded-full border border-gold-light flex items-center justify-center"><Plus className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mb-6 p-4 bg-cream rounded-2xl">
                <span className="text-muted">الإجمالي</span>
                <span className="text-2xl font-bold text-gold">{formatPrice(total)}</span>
              </div>

              <button onClick={handleAddToCart} className="btn-primary w-full text-lg py-4">
                <ShoppingBag className="w-5 h-5" />
                أضف إلى السلة
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
