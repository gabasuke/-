import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { siteInfo } from "@/data/site";

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteInfo.title,
  description: siteInfo.description,
  keywords: [
    "石垣島 居酒屋",
    "石垣島 深夜 居酒屋",
    "石垣島 朝6時",
    "石垣牛",
    "石垣島 海鮮",
    "Ishigaki izakaya",
    "Ishigaki late night food",
  ],
  metadataBase: new URL("https://wagamama-kimama.example.com"),
  alternates: {
    canonical: "/",
    languages: {
      ja: "/",
      en: "/",
    },
  },
  openGraph: {
    title: siteInfo.title,
    description: siteInfo.description,
    url: "/",
    siteName: siteInfo.name,
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "石垣島の深夜居酒屋 わがままきまま",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteInfo.title,
    description: siteInfo.description,
    images: [
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&h=630&q=80",
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#120b07",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={notoSansJp.variable}>{children}</body>
    </html>
  );
}
