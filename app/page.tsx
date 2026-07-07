import LandingPage from "@/components/LandingPage";
import { faqItems } from "@/data/site";
import ja from "@/messages/ja.json";

function resolveKey(key: string): string {
  return key.split(".").reduce<unknown>((acc, part) => {
    if (typeof acc === "object" && acc !== null && part in acc) {
      return (acc as Record<string, unknown>)[part];
    }
    return "";
  }, ja) as string;
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: resolveKey(item.questionKey),
    acceptedAnswer: {
      "@type": "Answer",
      text: resolveKey(item.answerKey),
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <LandingPage />
    </>
  );
}
