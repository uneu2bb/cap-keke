import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ركن الشوكولاتة",
  description: "قائمة مميزة من الحلويات والقهوة الفاخرة",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">{children}</body>
    </html>
  );
}
