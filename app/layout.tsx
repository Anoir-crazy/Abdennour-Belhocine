import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "عبد النور بلحسين | المنصة الرسمية",
  description: "منصة التعريف بالمسار والرؤية والمشروع والتصورات المستقبلية.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
