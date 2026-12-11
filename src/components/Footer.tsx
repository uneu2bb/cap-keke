"use client";

import Link from "next/link";
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { useSettings } from "@/context/SettingsContext";

export default function Footer() {
  const { settings } = useSettings();
  const wa = (settings.whatsapp_number || "").replace(/[^\d]/g, "");
  const bottom = settings.bottom_text || settings.about_text || "";

  return (
    <footer className="bg-[#004D50] text-[#F4FBFB] mt-20">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#009B9E] to-[#007A7D] flex items-center justify-center text-white font-bold text-lg overflow-hidden">
                {settings.logo_url && settings.logo_url.startsWith("data:") ? (
                  <img src={settings.logo_url} alt="" className="w-full h-full object-cover" />
                ) : (
                  "RC"
                )}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Rukn Al Chocolate</h3>
                <p className="text-sm text-[#C2ECEB]">قوالب فاخرة حسب الطلب</p>
              </div>
            </div>
            {bottom && (
              <p className="text-[#F4FBFB]/70 text-sm leading-relaxed whitespace-pre-wrap">{bottom}</p>
            )}
          </div>

          <div>
            <h4 className="text-lg font-semibold text-[#009B9E] mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-[#F4FBFB]/70 hover:text-[#009B9E] transition-colors text-sm">الرئيسية</Link></li>
              <li><Link href="/products" className="text-[#F4FBFB]/70 hover:text-[#009B9E] transition-colors text-sm">جميع القوالب</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-[#009B9E] mb-4">تواصل معنا</h4>
            <ul className="space-y-3">
              {settings.address && (
                <li className="flex items-start gap-3 text-sm text-[#F4FBFB]/70">
                  <MapPin className="w-5 h-5 text-[#009B9E] shrink-0 mt-0.5" />
                  <span>{settings.address}</span>
                </li>
              )}
              {settings.phone_numbers?.[0] && (
                <li className="flex items-center gap-3 text-sm text-[#F4FBFB]/70">
                  <Phone className="w-5 h-5 text-[#009B9E] shrink-0" />
                  <a href={`tel:${settings.phone_numbers[0]}`} className="hover:text-[#009B9E]">{settings.phone_numbers[0]}</a>
                </li>
              )}
              {settings.working_hours && (
                <li className="flex items-center gap-3 text-sm text-[#F4FBFB]/70">
                  <Clock className="w-5 h-5 text-[#009B9E] shrink-0" />
                  <span>{settings.working_hours}</span>
                </li>
              )}
            </ul>
            {wa && (
              <div className="flex gap-3 mt-5">
                <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center hover:bg-green-500 transition-colors">
                  <MessageCircle className="w-5 h-5 text-white" />
                </a>
              </div>
            )}
          </div>
        </div>
        <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm text-[#F4FBFB]/50">
          <p>© {new Date().getFullYear()} Rukn Al Chocolate Cake</p>
        </div>
      </div>
    </footer>
  );
}
