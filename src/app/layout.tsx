import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";
import { site } from "@/data/smartFactory";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: site.metaTitle,
  description: site.metaDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="flex min-h-screen flex-col bg-viewport-bg font-sans text-ink antialiased lg:h-screen lg:flex-row lg:overflow-hidden">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex-1 lg:min-h-0 lg:overflow-y-auto lg:px-[10px] lg:pb-[10px] lg:pt-[60px]">
            <div className="mx-3 mt-3 overflow-hidden rounded-[24px] bg-paper shadow-soft lg:mx-auto lg:mt-0 lg:min-h-[calc(100dvh-70px)] lg:w-full lg:max-w-[1100px] lg:rounded-[30px]">
              <main>{children}</main>
              <Footer />
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
