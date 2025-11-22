import type { Metadata } from "next";
import { Geist, Geist_Mono, Tajawal } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "السلام عليكم — مساحة لنشر التحية",
  description:
    "شارك تحية السلام باللغة العربية وتعرّف على قصصها العتيقة مع بطاقات جاهزة للمشاركة الفورية.",
  openGraph: {
    title: "السلام عليكم — مساحة لنشر التحية",
    description:
      "تحية السلام العربية مع شرح ومعانٍ رقيقة يمكن مشاركتها بكبسة زر.",
    url: "https://agentic-3bbf0761.vercel.app",
    siteName: "مساحة السلام",
    locale: "ar_AR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${tajawal.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
