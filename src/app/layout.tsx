import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "@/context/CartContext";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: "كاب كيك | Cap Keke - قوالب كيك فاخرة حسب الطلب",
  description:
    "متجر إلكتروني فاخر متخصص ببيع قوالب الكيك والتورتات حسب الطلب. تصاميم مميزة لأعياد الميلاد، الأعراس، التخرج والمناسبات الخاصة.",
  keywords: "كيك, تورتة, قوالب كيك, كيك حسب الطلب, حلويات فاخرة, Cap Keke",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className={`${cairo.className} bg-[#FDF8F3] text-[#3D2C2E] antialiased`}>
        <CartProvider>
          {children}
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: "#3D2C2E",
                color: "#FDF8F3",
                fontFamily: "var(--font-cairo)",
              },
            }}
          />
        </CartProvider>
      </body>
    </html>
  );
}
