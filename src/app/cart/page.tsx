"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice, generateOrderId } from "@/lib/utils";
import { storeSettings } from "@/lib/mock-data";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import toast from "react-hot-toast";

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, clearCart, totalItems } = useCart();
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryType, setDeliveryType] = useState<"pickup" | "delivery">("pickup");
  const [address, setAddress] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const deliveryFee = deliveryType === "delivery" ? storeSettings.delivery_fee : 0;
  const total = subtotal + deliveryFee;

  const handleSubmitOrder = async () => {
    if (!customerName.trim() || !customerPhone.trim()) {
      toast.error("يرجى إدخال الاسم ورقم الهاتف");
      return;
    }
    if (!pickupDate) {
      toast.error("يرجى تحديد تاريخ الاستلام");
      return;
    }
    if (items.length === 0) {
      toast.error("السلة فارغة");
      return;
    }

    setSubmitting(true);
    const orderNumber = generateOrderId();

    let message = `🎂 *طلب جديد من Rukn Al Chocolate Cake*\n`;
    message += `رقم الطلب: *${orderNumber}*\n\n`;
    message += `👤 الاسم: ${customerName}\n`;
    message += `📱 الهاتف: ${customerPhone}\n`;
    message += `📦 النوع: ${deliveryType === "pickup" ? "استلام من المحل" : "توصيل"}\n`;
    if (deliveryType === "delivery") message += `📍 العنوان: ${address}\n`;
    message += `📅 التاريخ: ${pickupDate}\n\n`;
    message += `*المنتجات:*\n`;
    items.forEach((item, i) => {
      const base = item.product.discount_price || item.product.price;
      message += `${i + 1}. ${item.product.name} × ${item.quantity} - ${formatPrice(base * item.quantity)}\n`;
    });
    message += `\n*الإجمالي: ${formatPrice(total)}*\n`;
    if (notes) message += `\n📝 ملاحظات: ${notes}`;

    const waUrl = `https://wa.me/${storeSettings.whatsapp_number}?text=${encodeURIComponent(message)}`;
    toast.success(`تم إنشاء الطلب ${orderNumber}`);
    clearCart();
    window.open(waUrl, "_blank");
    setSubmitting(false);
  };

  if (items.length === 0) {
    return (
      <>
        <Header />
        <main className="min-h-[60vh] flex flex-col items-center justify-center px-4">
          <ShoppingBag className="w-20 h-20 text-gold-light mb-6" />
          <h1 className="text-2xl font-bold text-dark mb-2">السلة فارغة</h1>
          <p className="text-muted mb-8">لم تقم بإضافة أي قوالب بعد</p>
          <Link href="/products" className="btn-primary">تصفح القوالب</Link>
        </main>
        <Footer />
        <WhatsAppFloat />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-dark mb-8">سلة المشتريات ({totalItems})</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item, index) => {
                const base = item.product.discount_price || item.product.price;
                const lineTotal = base * item.quantity;
                return (
                  <div key={index} className="card-luxury p-4 md:p-6 flex flex-col sm:flex-row gap-4">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full sm:w-28 h-28 object-cover rounded-2xl" />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h3 className="font-semibold text-dark">{item.product.name}</h3>
                        <button onClick={() => removeItem(index)} className="p-2 text-muted hover:text-red-500"><Trash2 className="w-5 h-5" /></button>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-3">
                          <button onClick={() => updateQuantity(index, item.quantity - 1)} className="w-8 h-8 rounded-full border border-gold-light flex items-center justify-center"><Minus className="w-4 h-4" /></button>
                          <span className="font-semibold w-6 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(index, item.quantity + 1)} className="w-8 h-8 rounded-full border border-gold-light flex items-center justify-center"><Plus className="w-4 h-4" /></button>
                        </div>
                        <span className="font-bold text-gold">{formatPrice(lineTotal)}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-1">
              <div className="card-luxury p-6 sticky top-24">
                <h2 className="text-xl font-bold text-dark mb-6">إتمام الطلب</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">الاسم الكامل *</label>
                    <input type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="input-luxury" placeholder="اسمك الكامل" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">رقم الهاتف *</label>
                    <input type="tel" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} className="input-luxury" placeholder="09xxxxxxxx" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">طريقة الاستلام</label>
                    <div className="flex gap-3">
                      <button type="button" onClick={() => setDeliveryType("pickup")} className={`flex-1 py-2.5 rounded-xl border-2 font-medium ${deliveryType === "pickup" ? "border-gold bg-gold/10 text-gold" : "border-gold-light text-muted"}`}>استلام من المحل</button>
                      <button type="button" onClick={() => setDeliveryType("delivery")} className={`flex-1 py-2.5 rounded-xl border-2 font-medium ${deliveryType === "delivery" ? "border-gold bg-gold/10 text-gold" : "border-gold-light text-muted"}`}>توصيل</button>
                    </div>
                  </div>
                  {deliveryType === "delivery" && (
                    <div>
                      <label className="block text-sm font-medium mb-1.5">عنوان التوصيل *</label>
                      <textarea value={address} onChange={(e) => setAddress(e.target.value)} className="input-luxury min-h-[80px]" placeholder="المدينة، الحي، الشارع..." />
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-medium mb-1.5">تاريخ الاستلام *</label>
                    <input type="date" value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} className="input-luxury" min={new Date().toISOString().split("T")[0]} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">ملاحظات</label>
                    <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="input-luxury min-h-[70px]" placeholder="أي ملاحظات إضافية..." />
                  </div>
                </div>

                <div className="border-t border-gold-light/40 mt-6 pt-4 space-y-2">
                  <div className="flex justify-between text-sm"><span className="text-muted">المجموع الفرعي</span><span>{formatPrice(subtotal)}</span></div>
                  {deliveryFee > 0 && <div className="flex justify-between text-sm"><span className="text-muted">رسوم التوصيل</span><span>{formatPrice(deliveryFee)}</span></div>}
                  <div className="flex justify-between text-lg font-bold pt-2"><span>الإجمالي</span><span className="text-gold">{formatPrice(total)}</span></div>
                </div>

                <button onClick={handleSubmitOrder} disabled={submitting} className="btn-primary w-full mt-6">
                  {submitting ? "جاري الإرسال..." : "تأكيد الطلب وإرسال عبر واتساب"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
