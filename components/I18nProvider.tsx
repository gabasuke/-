"use client";

import { AnimatePresence, motion } from "framer-motion";
import { NextIntlClientProvider } from "next-intl";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "@/messages/en.json";
import ja from "@/messages/ja.json";

type Locale = "ja" | "en";

const messages = { ja, en } as const;

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
} | null>(null);

export function useLocaleControls() {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error("useLocaleControls must be used within I18nProvider");
  }

  return context;
}

export default function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ja");

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(() => ({ locale, setLocale }), [locale]);

  return (
    <LocaleContext.Provider value={value}>
      <NextIntlClientProvider locale={locale} messages={messages[locale]} timeZone="Asia/Tokyo">
        <AnimatePresence mode="wait">
          <motion.div
            key={locale}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </NextIntlClientProvider>
    </LocaleContext.Provider>
  );
}
