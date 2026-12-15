"use client";

import Link from "next/link";
import { Phone, MapPin, Clock, Facebook, Instagram } from "lucide-react";
import { useSettings } from "@/context/SettingsContext";

export default function Footer() {
  const { settings } = useSettings();
  const wa = (settings.whatsapp_number || "").replace(/[^\d]/g, "");
  const bottom = settings.bottom_text || settings.about_text || "";
  const instagram = (settings as typeof settings & { instagram_url?: string }).instagram_url?.trim();
  const facebook = (settings as typeof settings & { facebook_url?: string }).facebook_url?.trim();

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
            {(wa || facebook || instagram) && (
              <div className="mt-6">
                <p className="text-sm font-semibold text-[#C2ECEB] mb-3">تابعنا وتواصل معنا</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {wa && (
                    <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer"
                      className="group flex items-center justify-center gap-3 rounded-2xl border border-[#62D6CE]/50 bg-gradient-to-br from-[#087D7D] to-[#006467] px-4 py-3.5 text-white shadow-[0_8px_24px_rgba(0,155,158,.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A6F0E9] hover:shadow-[0_12px_30px_rgba(0,155,158,.28)]">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 shadow-inner">
                        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M20 11.5a8.2 8.2 0 0 1-12.1 7.2L3 20l1.3-4.7A8.2 8.2 0 1 1 20 11.5Z"/><path d="M8.5 8.2c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.7 1.5-.5.5-1.2.7-1.9.6-1.1-.2-2.5-.9-3.8-2.1-1.1-1-2-2.4-2.2-3.5-.2-.8 0-1.5.4-2.1Z"/></svg>
                      </span>
                      <span className="text-base font-bold">واتساب</span>
                      <span className="text-lg opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                    </a>
                  )}
                  {facebook && (
                    <a href={facebook} target="_blank" rel="noopener noreferrer"
                      className="group flex items-center justify-center gap-3 rounded-2xl border border-[#62D6CE]/50 bg-gradient-to-br from-[#087D7D] to-[#006467] px-4 py-3.5 text-white shadow-[0_8px_24px_rgba(0,155,158,.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A6F0E9] hover:shadow-[0_12px_30px_rgba(0,155,158,.28)]">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 shadow-inner"><Facebook className="h-6 w-6" /></span>
                      <span className="text-base font-bold">فيسبوك</span>
                      <span className="text-lg opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                    </a>
                  )}
                  {instagram && (
                    <a href={instagram} target="_blank" rel="noopener noreferrer"
                      className="group flex items-center justify-center gap-3 rounded-2xl border border-[#62D6CE]/50 bg-gradient-to-br from-[#087D7D] to-[#006467] px-4 py-3.5 text-white shadow-[0_8px_24px_rgba(0,155,158,.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A6F0E9] hover:shadow-[0_12px_30px_rgba(0,155,158,.28)]">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 shadow-inner"><Instagram className="h-6 w-6" /></span>
                      <span className="text-base font-bold">انستغرام</span>
                      <span className="text-lg opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                    </a>
                  )}
                </div>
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
