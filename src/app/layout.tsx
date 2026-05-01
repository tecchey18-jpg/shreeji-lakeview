import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SHREEJI GUEST HOUSE & THE LAKE VIEW HOTEL | Premium Stay in Udaipur",
  description:
    "Experience luxury lakeside hospitality at Shreeji Guest House & The Lake View Hotel. Stunning lake views, premium rooms, and world-class dining in the heart of Udaipur.",
  keywords: [
    "Lake View Hotel",
    "Udaipur",
    "Shreeji Guest House",
    "Luxury Hotel",
    "Lake Pichola",
    "Premium Stay",
    "Rajasthan Hotels",
  ],
  authors: [{ name: "Shreeji Guest House & The Lake View Hotel" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "SHREEJI GUEST HOUSE & THE LAKE VIEW HOTEL",
    description:
      "Premium lakeside hospitality in the heart of Udaipur",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SHREEJI GUEST HOUSE & THE LAKE VIEW HOTEL",
    description:
      "Premium lakeside hospitality in the heart of Udaipur",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased bg-background text-foreground`}
        style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
