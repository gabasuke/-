import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { siteInfo } from "@/data/site";

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

// Restaurant は LocalBusiness のサブタイプのため、これ1つで両方の役割を兼ねます。
const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${siteInfo.siteUrl}/#restaurant`,
  name: siteInfo.name,
  description: siteInfo.description,
  image: siteInfo.ogImage,
  url: `${siteInfo.siteUrl}/`,
  servesCuisine: siteInfo.servesCuisine,
  priceRange: siteInfo.priceRange,
  acceptsReservations: true,
  address: {
    "@type": "PostalAddress",
    ...siteInfo.addressParts,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: siteInfo.openingHours.opens,
      closes: siteInfo.openingHours.closes,
    },
  ],
  telephone: siteInfo.phone,
};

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
  metadataBase: new URL(siteInfo.siteUrl),
  // 単一URL構成（言語切替はクライアントサイド）のため hreflang は出力しない。
  // 将来 /en などのロケール別ルートを追加した場合に languages を設定する。
  alternates: {
    canonical: "/",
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
        url: siteInfo.ogImage,
        width: 1200,
        height: 630,
        alt: `石垣島の深夜居酒屋 ${siteInfo.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteInfo.title,
    description: siteInfo.description,
    images: [siteInfo.ogImage],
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
      <body className={notoSansJp.variable}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
