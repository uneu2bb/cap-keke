"use client";

import { useState, useMemo } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { formatPrice, generateOrderId } from "@/lib/utils";
import { storeSettings } from "@/lib/mock-data";
import { Cake, Layers, Palette, Sparkles, Type, Send } from "lucide-react";
import toast from "react-hot-toast";

const SHAPES = [
  { id: "round", label: "دائري", emoji: "⭕" },
  { id: "square", label: "مربع", emoji: "⬜" },
  { id: "heart", label: "قلب", emoji: "❤️" },
  { id: "rectangle", label: "مستطيل", emoji: "▭" },
] as const;

const TIER_OPTIONS = [1, 2, 3, 4];
const COLOR_OPTIONS = [
  { id: "white", label: "أبيض", hex: "#FFFFFF" },
  { id: "cream", label: "كريمي", hex: "#FDF8F3" },
  { id: "pink", label: "وردي", hex: "#F8E1E7" },
  { id: "gold", label: "ذهبي", hex: "#D4AF37" },
  { id: "red", label: "أحمر", hex: "#E74C3C" },
  { id: "blue", label: "أزرق", hex: "#3498DB" },
];
const DECORATIONS = ["زهور سكرية", "لآلئ ذهبية", "شرائط ساتان", "شخصيات كرتونية", "فواكه طازجة", "ذهب صالح للأكل"];
const FLAVORS = ["فانيليا", "شوكولاتة", "فراولة", "ليمون", "كراميل"];
const FILLINGS = ["كريمة زبدية", "جناش شوكولاتة", "مربى فراولة", "كراميل مملح"];

const BASE_PRICES: Record<number, number> = { 1: 85000, 2: 160000, 3: 280000, 4: 420000 };

export default function CustomizePage() {
  const [shape, setShape] = useState<typeof SHAPES[number]["id"]>("round");
  const [tiers, setTiers] = useState(1);
  const [colors, setColors] = useState<string[]>(["white"]);
  const [decorations, setDecorations] = useState<string[]>([]);
  const [flavor, setFlavor] = useState(FLAVORS[0]);
  const [filling, setFilling] = useState(FILLINGS[0]);
  const [customText, setCustomText] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [notes, setNotes] = useState("");

  const estimatedPrice = useMemo(() => {
    let price = BASE_PRICES[tiers] || 85000;
    price += decorations.length * 18000;
    if (customText.trim()) price += 10000;
    if (colors.length > 2) price += 15000;
    return price;
  }, [tiers, decorations, customText, colors]);

  const toggleColor = (id: string) => {
    setColors((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((c) => c !== id) : prev) : [...prev, id].slice(0, 3)
    );
  };

  const toggleDecoration = (d: string) => {
    setDecorations((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]));
  };

  const handleSubmit = () => {
    if (!customerName.trim() || !customerPhone.trim()) {
      toast.error("يرجى إدخال الاسم ورقم الهاتف");
      return;
    }
    if (!pickupDate) {
      toast.error("يرجى تحديد تاريخ الاستلام");
      return;
    }

    const orderNumber = generateOrderId();
    const shapeLabel = SHAPES.find((s) => s.id === shape)?.label || shape;
    const colorLabels = colors.map((c) => COLOR_OPTIONS.find((o) => o.id === c)?.label || c).join("، ");

    let message = `🎂 *طلب تصميم كيك مخصص - Rukn Al Chocolate*\n`;
    message += `رقم الطلب: *${orderNumber}*\n\n`;
    message += `👤 الاسم: ${customerName}\n📱 الهاتف: ${customerPhone}\n📅 التاريخ: ${pickupDate}\n\n`;
    message += `*تفاصيل التصميم:*\n• الشكل: ${shapeLabel}\n• الطوابق: ${tiers}\n• الألوان: ${colorLabels}\n• النكهة: ${flavor}\n• الحشوة: ${filling}\n`;
    if (decorations.length) message += `• الزينة: ${decorations.join("، ")}\n`;
    if (customText) message += `• الكتابة: ${customText}\n`;
    message += `\n💰 السعر التقديري: *${formatPrice(estimatedPrice)}*\n`;
    if (notes) message += `\n📝 ملاحظات: ${notes}`;

    const waUrl = `https://wa.me/${storeSettings.whatsapp_number}?text=${encodeURIComponent(message)}`;
    toast.success("تم إرسال التصميم!");
    window.open(waUrl, "_blank");
  };

  return (
    <>
      <Header />
      <main className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-dark mb-3">صمم قالبك بنفسك</h1>
            <p className="text-muted max-w-xl mx-auto">اختر الشكل والطوابق والألوان والزينة، وشاهد السعر التقديري فوراً</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2">
              <div className="card-luxury p-6 sticky top-24 cake-preview min-h-[320px] flex flex-col items-center justify-center">
                <p className="text-sm text-muted mb-4">معاينة تقريبية</p>
                <div className="text-6xl mb-4">{SHAPES.find((s) => s.id === shape)?.emoji}</div>
                <p className="text-sm text-muted">{tiers} طابق · {colors.length} لون</p>
                {customText && <p className="mt-3 text-sm font-medium bg-white/80 px-3 py-1 rounded-full">“{customText}”</p>}
                <div className="text-center mt-6">
                  <p className="text-sm text-muted">السعر التقديري</p>
                  <p className="text-3xl font-bold text-gold mt-1">{formatPrice(estimatedPrice)}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-5">
              <section className="card-luxury p-5">
                <h3 className="font-semibold text-dark flex items-center gap-2 mb-4"><Cake className="w-5 h-5 text-gold" /> شكل الكيك</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {SHAPES.map((s) => (
                    <button key={s.id} onClick={() => setShape(s.id)} className={`py-3 px-2 rounded-2xl border-2 transition-all ${shape === s.id ? "border-gold bg-gold/10 text-gold" : "border-gold-light"}`}>
                      <span className="text-2xl block mb-1">{s.emoji}</span>
                      <span className="text-sm font-medium">{s.label}</span>
                    </button>
                  ))}
                </div>
              </section>

              <section className="card-luxury p-5">
                <h3 className="font-semibold text-dark flex items-center gap-2 mb-4"><Layers className="w-5 h-5 text-gold" /> عدد الطوابق</h3>
                <div className="flex gap-3">
                  {TIER_OPTIONS.map((t) => (
                    <button key={t} onClick={() => setTiers(t)} className={`flex-1 py-3 rounded-2xl border-2 font-bold ${tiers === t ? "border-gold bg-gold/10 text-gold" : "border-gold-light"}`}>{t}</button>
                  ))}
                </div>
              </section>

              <section className="card-luxury p-5">
                <h3 className="font-semibold text-dark flex items-center gap-2 mb-4"><Palette className="w-5 h-5 text-gold" /> الألوان</h3>
                <div className="flex flex-wrap gap-3">
                  {COLOR_OPTIONS.map((c) => (
                    <button key={c.id} onClick={() => toggleColor(c.id)} className={`w-12 h-12 rounded-full border-4 transition-all ${colors.includes(c.id) ? "border-gold scale-110 shadow-gold" : "border-white shadow-soft"}`} style={{ backgroundColor: c.hex }} title={c.label} />
                  ))}
                </div>
              </section>

              <section className="card-luxury p-5">
                <h3 className="font-semibold text-dark flex items-center gap-2 mb-4"><Sparkles className="w-5 h-5 text-gold" /> الزينة</h3>
                <div className="flex flex-wrap gap-2">
                  {DECORATIONS.map((d) => (
                    <button key={d} onClick={() => toggleDecoration(d)} className={`px-4 py-2 rounded-full text-sm font-medium ${decorations.includes(d) ? "bg-gold text-white" : "bg-cream-dark text-dark"}`}>{d}</button>
                  ))}
                </div>
              </section>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <section className="card-luxury p-5">
                  <h3 className="font-semibold text-dark mb-3">النكهة</h3>
                  <select value={flavor} onChange={(e) => setFlavor(e.target.value)} className="input-luxury">
                    {FLAVORS.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </section>
                <section className="card-luxury p-5">
                  <h3 className="font-semibold text-dark mb-3">الحشوة</h3>
                  <select value={filling} onChange={(e) => setFilling(e.target.value)} className="input-luxury">
                    {FILLINGS.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </section>
              </div>

              <section className="card-luxury p-5">
                <h3 className="font-semibold text-dark flex items-center gap-2 mb-3"><Type className="w-5 h-5 text-gold" /> الكتابة على الكيك</h3>
                <input type="text" value={customText} onChange={(e) => setCustomText(e.target.value)} className="input-luxury" placeholder="مثال: عيد ميلاد سعيد" maxLength={40} />
              </section>

              <section className="card-luxury p-5">
                <h3 className="font-semibold text-dark mb-4">بيانات الطلب</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-1.5">الاسم *</label>
                      <input type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="input-luxury" />
                    </div>
                    <div>
                      <label className="block text-sm mb-1.5">الهاتف *</label>
                      <input type="tel" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} className="input-luxury" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm mb-1.5">تاريخ الاستلام *</label>
                    <input type="date" value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} className="input-luxury" min={new Date().toISOString().split("T")[0]} />
                  </div>
                  <div>
                    <label className="block text-sm mb-1.5">ملاحظات</label>
                    <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="input-luxury min-h-[70px]" />
                  </div>
                </div>
              </section>

              <button onClick={handleSubmit} className="btn-primary w-full text-lg py-4">
                <Send className="w-5 h-5" />
                إرسال التصميم عبر واتساب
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
