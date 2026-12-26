import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteShell } from "./components";
export const metadata: Metadata = { title: "عبد النور بلحسين | المنصة التعريفية", description: "منصة تعريفية بالمسار الأكاديمي والمهني والرؤية والمبادرات." };
export default function RootLayout({children}:{children:ReactNode}) { return <html lang="ar" dir="rtl"><body><SiteShell>{children}</SiteShell></body></html>; }
