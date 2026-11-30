import type { Metadata } from "next";
import Header from "@/components/sites/bean/Header";
import Footer from "@/components/sites/bean/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bean Restaurants",
  description: "Trải nghiệm ẩm thực tinh tế tại Bean Restaurant.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,400&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning className="min-h-screen bg-[#f4ead4] text-[#3a2e22] antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
