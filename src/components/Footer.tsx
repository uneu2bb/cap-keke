import Link from "next/link";
import { Phone, MapPin, Clock, Instagram, MessageCircle } from "lucide-react";
import { storeSettings } from "@/lib/mock-data";

export default function Footer() {
  return (
    <footer className="bg-dark text-cream mt-20">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-white font-bold text-lg">
                RC
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Rukn Al Chocolate</h3>
                <p className="text-sm text-gold-light">قوالب فاخرة حسب الطلب</p>
              </div>
            </div>
            <p className="text-cream/70 text-sm leading-relaxed">
              {storeSettings.about_text}
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-gold mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              {[
                { href: "/", label: "الرئيسية" },
                { href: "/products", label: "جميع القوالب" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-cream/70 hover:text-gold transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-gold mb-4">التصنيفات</h4>
            <ul className="space-y-2">
              {["أعياد الميلاد", "الأطفال", "الأعراس", "التخرج", "الفاخرة"].map((cat) => (
                <li key={cat}>
                  <Link href="/products" className="text-cream/70 hover:text-gold transition-colors text-sm">
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-gold mb-4">تواصل معنا</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-cream/70">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>{storeSettings.address}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-cream/70">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <span>{storeSettings.phone_numbers[0]}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-cream/70">
                <Clock className="w-5 h-5 text-gold shrink-0" />
                <span>{storeSettings.working_hours}</span>
              </li>
            </ul>
            <div className="flex gap-3 mt-5">
              <a href={`https://wa.me/${storeSettings.whatsapp_number}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center hover:bg-green-500 transition-colors">
                <MessageCircle className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center hover:opacity-90 transition-opacity">
                <Instagram className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm text-cream/50">
          <p>© {new Date().getFullYear()} Rukn Al Chocolate Cake. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
