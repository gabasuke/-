import LandingPage from "@/components/LandingPage";
import { faqItems, reservationLinks, siteInfo } from "@/data/site";
import ja from "@/messages/ja.json";

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": "https://wagamama-kimama.example.com/#restaurant",
  name: siteInfo.name,
  description: siteInfo.description,
  image:
    "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&h=630&q=80",
  url: "https://wagamama-kimama.example.com/",
  servesCuisine: ["沖縄料理", "石垣牛", "海鮮", "居酒屋"],
  priceRange: "¥¥",
  acceptsReservations: true,
  address: {
    "@type": "PostalAddress",
    streetAddress: "字石垣42 守下ビル2階",
    addressLocality: "石垣市",
    addressRegion: "沖縄県",
    addressCountry: "JP",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "18:00",
      closes: "06:00",
    },
  ],
  telephone: siteInfo.phone,
  sameAs: [reservationLinks.instagram],
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://wagamama-kimama.example.com/#localbusiness",
  name: siteInfo.name,
  description: siteInfo.description,
  address: restaurantJsonLd.address,
  openingHours: "Mo-Su 18:00-06:00",
  telephone: siteInfo.phone,
  url: "https://wagamama-kimama.example.com/",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.questionKey.split(".").reduce<unknown>((acc, key) => {
      if (typeof acc === "object" && acc !== null && key in acc) {
        return (acc as Record<string, unknown>)[key];
      }

      return "";
    }, ja) as string,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answerKey.split(".").reduce<unknown>((acc, key) => {
        if (typeof acc === "object" && acc !== null && key in acc) {
          return (acc as Record<string, unknown>)[key];
        }

        return "";
      }, ja) as string,
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <LandingPage />
    </>
  );
}
