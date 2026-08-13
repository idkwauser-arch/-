import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazir",
  display: "swap",
});

export const metadata: Metadata = {
  title: "نظریه آگاهی واحد و تکامل‌یابنده",
  description:
    "یک تجربه تعاملی و فلسفی درباره آگاهی، کیهان، زندگی، مرگ و بازگشت به آگاهی کل.",
  openGraph: {
    title: "نظریه آگاهی واحد و تکامل‌یابنده",
    description:
      "یک تجربه تعاملی و فلسفی درباره آگاهی، کیهان، زندگی، مرگ و بازگشت به آگاهی کل.",
    locale: "fa_IR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="font-vazir antialiased">{children}</body>
    </html>
  );
}
