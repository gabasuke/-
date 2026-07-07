"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import I18nProvider, { useLocaleControls } from "@/components/I18nProvider";
import {
  faqItems,
  features,
  galleryItems,
  heroSlides,
  menuItems,
  reservationLinks,
  siteInfo,
  travelGuideItems,
} from "@/data/site";

/* ─── constants ─────────────────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};
const containerClass = "mx-auto max-w-7xl px-5 sm:px-8";
const sectionClass = "py-16 sm:py-24";
const instagramStats = [
  { likes: 112, comments: 9 },
  { likes: 84, comments: 6 },
  { likes: 103, comments: 11 },
];
type TranslationKey = Parameters<ReturnType<typeof useTranslations>>[0];
type ReviewItem = { text: string; author: string; platform: string; from: string };

/* ─── hooks ──────────────────────────────────────────────────────────── */
function useActiveSection(ids: string[]) {
  const [activeId, setActiveId] = useState("");
  useEffect(() => {
    const observers = ids.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveId(id); },
        { rootMargin: "-30% 0px -60% 0px" }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return activeId;
}

// rAFでスロットリングしたスクロール購読。購読側コンポーネント内でのみ再レンダリングを起こす。
function useThrottledScroll(onScroll: () => void) {
  useEffect(() => {
    let rafId = 0;
    const handler = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        onScroll();
      });
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => {
      window.removeEventListener("scroll", handler);
      if (rafId) cancelAnimationFrame(rafId);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/* ─── primitives ─────────────────────────────────────────────────────── */
function FadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <FadeIn className="mx-auto max-w-3xl text-center">
      <p className="mb-3 text-xs font-black tracking-[0.28em] text-[#8be7ff]">{eyebrow}</p>
      <h2 className="text-balance text-3xl font-black leading-tight text-white sm:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-[#f7e7c8]/72 sm:text-lg">{description}</p>
    </FadeIn>
  );
}

function LanguageSwitcher() {
  const t = useTranslations("nav");
  const { locale, setLocale } = useLocaleControls();
  return (
    <div
      className="flex rounded-full border border-white/15 bg-black/28 p-1 backdrop-blur"
      aria-label={t("language")}
    >
      {[
        { code: "ja", label: "JP" },
        { code: "en", label: "EN" },
      ].map((item) => (
        <button
          key={item.code}
          type="button"
          onClick={() => setLocale(item.code as "ja" | "en")}
          className={`rounded-full px-3 py-2 text-xs font-black transition ${
            locale === item.code ? "bg-[#08b9e6] text-[#061014]" : "text-white/78 hover:text-white"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

function ReservationButton({
  href,
  label,
  icon,
  variant = "orange",
}: {
  href: string;
  label: string;
  icon: string;
  variant?: "orange" | "blue" | "dark";
}) {
  const isExternal = href.startsWith("http");
  const cls =
    variant === "orange"
      ? "button-glow bg-[#ff8a1f] text-[#1b0d05] hover:bg-[#ffb13f]"
      : variant === "blue"
        ? "bg-[#08b9e6] text-[#061014] hover:bg-[#77e8ff]"
        : "border border-white/18 bg-white/8 text-white hover:border-[#08b9e6] hover:bg-white/12";
  return (
    <Link
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-center text-sm font-black tracking-wide transition hover:-translate-y-0.5 ${cls}`}
    >
      <span
        className="flex h-6 min-w-6 items-center justify-center rounded-full bg-black/12 text-[11px] font-black"
        aria-hidden="true"
      >
        {icon}
      </span>
      {label}
    </Link>
  );
}

/* ─── ScrollProgressBar ─────────────────────────────────────────────── */
function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  // 毎スクロールで発火するためReact stateを介さずDOMを直接更新する
  useThrottledScroll(() => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
    if (barRef.current) barRef.current.style.width = `${progress}%`;
  });

  return (
    <div className="fixed left-0 right-0 top-0 z-60 h-[2px] bg-white/10">
      <div
        ref={barRef}
        className="h-full bg-linear-to-r from-[#08b9e6] to-[#ff8a1f]"
        style={{ width: "0%", transition: "width 0.1s linear" }}
      />
    </div>
  );
}

/* ─── MobileMenu ────────────────────────────────────────────────────── */
function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const t = useTranslations("nav");
  const tRes = useTranslations("reservation");

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const navItems = [
    { href: "#menu", label: t("menu") },
    { href: "#reservation", label: t("reservation") },
    { href: "#instagram", label: t("instagram") },
    { href: "#access", label: t("access") },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-50 flex w-72 flex-col bg-[#0d0805] shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 26, stiffness: 220 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <span className="text-sm font-black tracking-[0.16em] text-white">{siteInfo.name}</span>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 text-white/60 transition hover:text-white"
                aria-label="メニューを閉じる"
              >
                ✕
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex flex-col gap-2 p-6">
              {navItems.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  onClick={onClose}
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-base font-black text-white transition hover:border-[#08b9e6]/40 hover:bg-white/10 hover:text-[#08b9e6]"
                >
                  {label}
                </a>
              ))}
            </nav>

            {/* Language + CTA */}
            <div className="mt-auto border-t border-white/10 p-6 space-y-4">
              <LanguageSwitcher />
              <ReservationButton href={reservationLinks.phone} icon="TEL" label={tRes("phone")} />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

/* ─── ScrollToTopButton ─────────────────────────────────────────────── */
function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useThrottledScroll(() => {
    // 閾値をまたいだ時のみstateが変わるため、スクロール中の再レンダリングはほぼ発生しない
    setVisible(window.scrollY > 500);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-28 right-6 z-40 hidden h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0d0805]/90 text-sm text-white shadow-xl shadow-black/40 backdrop-blur-xl md:flex"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={{ y: -2 }}
          aria-label="ページトップへ戻る"
        >
          ↑
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ─── SiteHeader ─────────────────────────────────────────────────────── */
function SiteHeader() {
  const t = useTranslations("nav");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection(["menu", "reservation", "instagram", "access"]);

  const navItems = [
    { href: "#menu", id: "menu", label: t("menu") },
    { href: "#reservation", id: "reservation", label: t("reservation") },
    { href: "#instagram", id: "instagram", label: t("instagram") },
    { href: "#access", id: "access", label: t("access") },
  ];

  return (
    <>
      <header className="fixed inset-x-0 top-[2px] z-30 border-b border-white/10 bg-black/20 backdrop-blur-md">
        <div className={`${containerClass} flex items-center justify-between gap-4 py-4`}>
          <Link
            href="#"
            className="shrink-0 text-sm font-black tracking-[0.18em] text-white sm:text-base"
          >
            {siteInfo.name}
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 text-sm font-bold text-white/80 lg:flex"
          >
            {navItems.map(({ href, id, label }) => (
              <Link
                key={id}
                href={href}
                className={`relative transition ${
                  activeSection === id
                    ? "font-black text-[#08b9e6]"
                    : "hover:text-[#08b9e6]"
                }`}
              >
                {label}
                {activeSection === id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-[#08b9e6]"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Right: language + hamburger */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-xl border border-white/15 bg-black/28 lg:hidden"
              aria-label="メニューを開く"
            >
              <span className="h-[2px] w-5 bg-white" />
              <span className="h-[2px] w-5 bg-white" />
              <span className="h-[2px] w-3.5 self-start bg-white" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────────── */
function Hero() {
  const t = useTranslations();
  const quickItems = t.raw("hero.quick") as string[];
  const trustItems = t.raw("hero.trust") as string[];
  const [currentSlide, setCurrentSlide] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
  };

  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    startTimer();
  };

  return (
    <section className="relative min-h-svh overflow-hidden">
      {/* Cross-fade slider */}
      <div className="absolute inset-0">
        {heroSlides.map((slide, i) => (
          <motion.div
            key={slide.src}
            className="absolute inset-0"
            animate={{ opacity: i === currentSlide ? 1 : 0 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          >
            <Image
              src={slide.src}
              alt={t(slide.altKey as TranslationKey)}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        ))}
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,5,4,0.94),rgba(18,11,7,0.78)_48%,rgba(7,5,4,0.55)),radial-gradient(circle_at_72%_20%,rgba(8,185,230,0.16),transparent_30rem)]" />

      <div className={`${containerClass} relative z-10 flex min-h-svh items-center pb-24 pt-32`}>
        <div className="max-w-3xl">
          <motion.p
            className="mb-5 inline-flex rounded-full border border-[#08b9e6]/35 bg-black/35 px-4 py-2 text-xs font-black tracking-[0.16em] text-[#a7efff] backdrop-blur"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {t("hero.badge")}
          </motion.p>
          <motion.h1
            className="text-balance whitespace-pre-line text-4xl font-black leading-[1.08] text-white drop-shadow-2xl sm:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            {t("hero.title")}
          </motion.h1>
          <motion.p
            className="mt-6 max-w-2xl text-base font-bold leading-8 text-[#fff4dd]/90 sm:text-xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
          >
            {t("hero.subtitle")}
          </motion.p>
          <motion.div
            className="mt-9 flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
          >
            <ReservationButton href="#reservation" icon="RSV" label={t("hero.reserve")} />
            <ReservationButton
              href={reservationLinks.instagram}
              icon="IG"
              label={t("hero.instagram")}
              variant="dark"
            />
          </motion.div>
          <motion.div
            className="mt-9 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
          >
            {quickItems.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/12 bg-black/35 p-3 text-center backdrop-blur"
              >
                <span className="text-sm font-black text-white sm:text-base">{item}</span>
              </div>
            ))}
          </motion.div>
          <motion.div
            className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-[#f7e7c8]/78"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.42 }}
          >
            {trustItems.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/8 px-3 py-2"
              >
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 right-8 z-20 flex items-center gap-2">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goToSlide(i)}
            aria-label={`スライド ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === currentSlide
                ? "h-1.5 w-8 bg-white"
                : "h-1.5 w-1.5 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

/* ─── Features ───────────────────────────────────────────────────────── */
function Features() {
  const t = useTranslations();
  return (
    <section className={`relative ${sectionClass}`}>
      <div className={containerClass}>
        <SectionHeading
          eyebrow={t("features.eyebrow")}
          title={t("features.title")}
          description={t("features.description")}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FadeIn key={feature.titleKey} delay={index * 0.06}>
              <motion.article
                whileHover={{ y: -4 }}
                className="group h-full rounded-3xl border border-white/10 bg-[#1d1009]/72 p-6 shadow-xl shadow-black/20 transition hover:border-[#08b9e6]/40"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#08b9e6] text-sm font-black text-[#061014] transition group-hover:bg-[#ff8a1f]">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-black text-white">
                  {t(feature.titleKey as TranslationKey)}
                </h3>
                <p className="mt-4 leading-7 text-[#f7e7c8]/76">
                  {t(feature.descriptionKey as TranslationKey)}
                </p>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── MenuSection ────────────────────────────────────────────────────── */
function MenuSection() {
  const t = useTranslations();
  return (
    <section id="menu" className={`wood-panel ${sectionClass}`}>
      <div className={containerClass}>
        <SectionHeading
          eyebrow={t("menu.eyebrow")}
          title={t("menu.title")}
          description={t("menu.description")}
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {menuItems.map((item, index) => {
            const name = t(item.nameKey as TranslationKey);
            return (
              <FadeIn
                key={item.nameKey}
                delay={index * 0.05}
                className={index === 0 ? "md:col-span-2 xl:col-span-2" : ""}
              >
                <motion.article
                  whileHover={{ y: -4 }}
                  className="group relative min-h-[300px] overflow-hidden rounded-[1.6rem] border border-white/12 bg-black shadow-xl shadow-black/25"
                >
                  <Image
                    src={item.image}
                    alt={name}
                    fill
                    loading="lazy"
                    sizes={
                      index === 0
                        ? "(min-width: 1280px) 480px, 100vw"
                        : "(min-width: 1280px) 240px, (min-width: 768px) 50vw, 100vw"
                    }
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black via-black/42 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="mb-3 inline-flex rounded-full bg-[#ff8a1f] px-3 py-1 text-xs font-black text-[#1b0d05]">
                      {t(item.labelKey as TranslationKey)}
                    </p>
                    <h3 className="text-xl font-black text-white sm:text-2xl">{name}</h3>
                  </div>
                </motion.article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── ReservationSection ─────────────────────────────────────────────── */
function ReservationSection() {
  const t = useTranslations("reservation");
  return (
    <section id="reservation" className={sectionClass}>
      <div className={`${containerClass} grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center`}>
        <FadeIn>
          <p className="mb-3 text-xs font-black tracking-[0.28em] text-[#8be7ff]">{t("eyebrow")}</p>
          <h2 className="text-balance text-4xl font-black leading-tight text-white sm:text-6xl">
            {t("title")}
          </h2>
          <p className="mt-6 text-base font-bold leading-8 text-[#f7e7c8]/82 sm:text-lg">
            {t("lead")}
          </p>
          <p className="mt-6 inline-flex rounded-full border border-[#ff8a1f]/40 bg-[#ff8a1f]/14 px-5 py-3 font-black text-[#ffcf75]">
            {t("busy")}
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="rounded-[1.6rem] border border-white/12 bg-[#120b07]/90 p-6 shadow-xl shadow-black/25 sm:p-8">
            <h3 className="text-3xl font-black text-white">{t("cardTitle")}</h3>
            <p className="mt-4 leading-8 text-[#f7e7c8]/76">{t("cardDescription")}</p>
            <div className="mt-8 grid gap-3">
              <ReservationButton href={reservationLinks.phone} icon="TEL" label={t("phone")} />
              <ReservationButton
                href={reservationLinks.tabelog}
                icon="TB"
                label={t("tabelog")}
                variant="blue"
              />
              <ReservationButton
                href={reservationLinks.hotpepper}
                icon="HP"
                label={t("hotpepper")}
                variant="dark"
              />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─── InstagramSection ───────────────────────────────────────────────── */
function InstagramSection() {
  const t = useTranslations();
  return (
    <section id="instagram" className={sectionClass}>
      <div
        className={`${containerClass} grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center`}
      >
        <FadeIn>
          <p className="mb-3 text-xs font-black tracking-[0.28em] text-[#8be7ff]">
            {t("instagram.eyebrow")}
          </p>
          <h2 className="text-balance text-4xl font-black leading-tight text-white sm:text-6xl">
            {t("instagram.title")}
          </h2>
          <p className="mt-6 text-lg leading-9 text-[#f7e7c8]/78">
            {t("instagram.description")}
          </p>
          <div className="mt-8">
            <ReservationButton
              href={reservationLinks.instagram}
              icon="IG"
              label={t("instagram.button")}
              variant="blue"
            />
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="rounded-[1.6rem] border border-white/12 bg-[#1d1009]/80 p-4 shadow-xl shadow-black/25">
            <div className="mb-3 flex items-center gap-2 px-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-[#ff8a1f] to-[#08b9e6] text-xs font-black text-white">
                IG
              </div>
              <div>
                <p className="text-xs font-black text-white">@wagamama_kimama</p>
                <p className="text-[10px] text-[#f7e7c8]/50">石垣島 わがままきまま</p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {menuItems.slice(0, 3).map((item, index) => {
                const name = t(item.nameKey as TranslationKey);
                const stats = instagramStats[index];
                return (
                  <article
                    key={item.nameKey}
                    className="overflow-hidden rounded-[1.2rem] bg-black/50"
                  >
                    <div className="relative aspect-square">
                      <Image
                        src={item.image}
                        alt={`${name} Instagram`}
                        fill
                        loading="lazy"
                        sizes="(min-width: 1024px) 220px, (min-width: 640px) 33vw, 100vw"
                        className="object-cover transition duration-500 hover:scale-105"
                      />
                    </div>
                    <div className="p-3">
                      <div className="flex items-center gap-3 text-[#f7e7c8]/60">
                        <span className="text-xs">♡ {stats.likes}</span>
                        <span className="text-xs">💬 {stats.comments}</span>
                      </div>
                      <p className="mt-1.5 text-xs font-bold leading-5 text-white/80">
                        {name} {t("instagram.postSuffix")} ✨
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─── GallerySection ─────────────────────────────────────────────────── */
function GallerySection() {
  const t = useTranslations();
  const [selected, setSelected] = useState<(typeof galleryItems)[number] | null>(null);
  const selectedLabel = selected ? t(selected.labelKey as TranslationKey) : "";

  return (
    <section className={sectionClass}>
      <div className={containerClass}>
        <SectionHeading
          eyebrow={t("gallery.eyebrow")}
          title={t("gallery.title")}
          description={t("gallery.description")}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {galleryItems.map((item, index) => {
            const label = t(item.labelKey as TranslationKey);
            return (
              <FadeIn
                key={item.labelKey}
                delay={index * 0.05}
                className={index === 0 ? "lg:col-span-2 lg:row-span-2" : ""}
              >
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="group relative block min-h-[240px] w-full overflow-hidden rounded-[1.4rem] border border-white/10 bg-black text-left"
                >
                  <Image
                    src={item.src}
                    alt={label}
                    fill
                    loading="lazy"
                    sizes={
                      index === 0
                        ? "(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
                        : "(min-width: 1024px) 240px, (min-width: 640px) 50vw, 100vw"
                    }
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/78 to-transparent" />
                  <span className="absolute bottom-5 left-5 rounded-full bg-black/40 px-4 py-2 text-sm font-black text-white backdrop-blur">
                    {label}
                  </span>
                </button>
              </FadeIn>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected ? (
          <motion.button
            type="button"
            aria-label={t("gallery.close")}
            className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/84 p-5 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative h-[72vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/18"
              initial={{ scale: 0.96, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 20 }}
            >
              <Image src={selected.src} alt={selectedLabel} fill sizes="90vw" className="object-cover" />
              <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur">
                ✕
              </div>
            </motion.div>
          </motion.button>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

/* ─── TravelGuideSection ─────────────────────────────────────────────── */
function TravelGuideSection() {
  const t = useTranslations();
  return (
    <section className={`wood-panel ${sectionClass}`}>
      <div className={containerClass}>
        <SectionHeading
          eyebrow={t("travelGuide.eyebrow")}
          title={t("travelGuide.title")}
          description={t("travelGuide.description")}
        />
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {travelGuideItems.map((item, index) => (
            <FadeIn key={item.titleKey} delay={index * 0.06}>
              <article className="h-full rounded-3xl border border-white/12 bg-black/35 p-6 shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:border-[#08b9e6]/40">
                <div className="mb-5 inline-flex rounded-2xl bg-[#ff8a1f] px-4 py-3 text-sm font-black text-[#1b0d05]">
                  {item.icon}
                </div>
                <h3 className="text-xl font-black text-white">
                  {t(item.titleKey as TranslationKey)}
                </h3>
                <p className="mt-4 leading-7 text-[#f7e7c8]/76">
                  {t(item.descriptionKey as TranslationKey)}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── AccessSection ──────────────────────────────────────────────────── */
function AccessSection() {
  const t = useTranslations("access");
  return (
    <section id="access" className={sectionClass}>
      <div className={`${containerClass} grid gap-8 lg:grid-cols-[1.1fr_0.9fr]`}>
        <FadeIn>
          <div className="h-[360px] overflow-hidden rounded-3xl border border-white/12 bg-black shadow-xl sm:h-[440px]">
            <iframe
              title="わがままきまま Google Map"
              src={siteInfo.mapUrl}
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="rounded-[1.6rem] border border-white/12 bg-[#120b07]/88 p-7 shadow-xl shadow-black/25 sm:p-8">
            <p className="mb-3 text-xs font-black tracking-[0.28em] text-[#8be7ff]">
              {t("eyebrow")}
            </p>
            <h2 className="text-4xl font-black text-white">{siteInfo.name}</h2>
            <dl className="mt-8 space-y-5 text-[#f7e7c8]/82">
              {[
                [t("address"), siteInfo.address],
                [t("hours"), siteInfo.hours],
                [t("busyTime"), "21:00〜23:00"],
              ].map(([label, value]) => (
                <div key={label} className="border-b border-white/10 pb-5">
                  <dt className="text-sm font-black text-[#ffcf75]">{label}</dt>
                  <dd className="mt-2 text-lg font-bold text-white">{value}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-7 grid gap-3 text-sm font-bold text-white sm:grid-cols-3">
              {[t("smoking"), t("group"), t("terrace")].map((item) => (
                <li
                  key={item}
                  className="rounded-2xl bg-white/10 px-4 py-3 text-center"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-7 rounded-2xl border border-[#ff8a1f]/35 bg-[#ff8a1f]/12 p-4 font-bold leading-7 text-[#ffe0b2]">
              {t("notice")}
            </p>
            <div className="mt-7">
              <ReservationButton href={reservationLinks.phone} icon="TEL" label={t("phone")} />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─── Reviews ────────────────────────────────────────────────────────── */
function Reviews() {
  const t = useTranslations();
  const reviews = t.raw("reviews.items") as ReviewItem[];

  return (
    <section className={sectionClass}>
      <div className={containerClass}>
        <SectionHeading
          eyebrow={t("reviews.eyebrow")}
          title={t("reviews.title")}
          description={t("reviews.description")}
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {reviews.map((review, index) => (
            <FadeIn key={review.author + index} delay={index * 0.08}>
              <article className="flex h-full flex-col rounded-3xl border border-white/12 bg-[#1d1009]/82 p-6 shadow-xl shadow-black/20">
                {/* Stars */}
                <div className="flex gap-0.5 text-lg text-[#ffcf75]">★★★★★</div>

                {/* Platform badge */}
                <div className="mt-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#08b9e6]/30 bg-[#08b9e6]/10 px-3 py-1 text-[11px] font-black tracking-wide text-[#8be7ff]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#08b9e6]" />
                    {review.platform}
                  </span>
                </div>

                {/* Review text */}
                <blockquote className="mt-4 flex-1 text-base font-bold leading-7 text-white">
                  「{review.text}」
                </blockquote>

                {/* Author */}
                <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#08b9e6]/40 to-[#ff8a1f]/40 text-sm font-black text-white">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-black text-white">{review.author}</p>
                    <p className="text-xs text-[#f7e7c8]/50">{review.from}</p>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FaqSection ─────────────────────────────────────────────────────── */
function FaqSection() {
  const t = useTranslations();
  return (
    <section className={`${sectionClass} pb-36`}>
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t("faq.eyebrow")}
          title={t("faq.title")}
          description={t("faq.description")}
        />
        <div className="mt-10 space-y-4">
          {faqItems.map((item, index) => (
            <FadeIn key={item.questionKey} delay={index * 0.05}>
              <details className="group rounded-[1.3rem] border border-white/12 bg-[#1d1009]/82 p-5 open:border-[#08b9e6]/50 sm:p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-black text-white">
                  {t(item.questionKey as TranslationKey)}
                  <span className="ml-4 shrink-0 rounded-full border border-white/20 p-1 text-[#08b9e6] transition group-open:rotate-45">
                    ＋
                  </span>
                </summary>
                <p className="mt-4 leading-8 text-[#f7e7c8]/78">
                  {t(item.answerKey as TranslationKey)}
                </p>
              </details>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FloatingCTA ────────────────────────────────────────────────────── */
function FloatingCTA() {
  const t = useTranslations("reservation");
  return (
    <>
      {/* Desktop */}
      <div className="fixed bottom-6 right-6 z-40 hidden w-[260px] rounded-[1.4rem] border border-white/12 bg-[#070504]/88 p-3 shadow-xl shadow-black/35 backdrop-blur-xl md:block">
        <p className="mb-2 px-2 text-center text-xs font-black tracking-wide text-[#ffcf75]">
          {t("cardTitle")}
        </p>
        <div className="grid gap-2">
          <ReservationButton href={reservationLinks.phone} icon="TEL" label={t("phone")} />
          <ReservationButton
            href={reservationLinks.tabelog}
            icon="TB"
            label={t("tabelog")}
            variant="dark"
          />
          <ReservationButton
            href={reservationLinks.hotpepper}
            icon="HP"
            label={t("hotpepper")}
            variant="dark"
          />
          <ReservationButton
            href={reservationLinks.instagram}
            icon="IG"
            label="Instagram"
            variant="dark"
          />
        </div>
      </div>

      {/* Mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#070504]/92 p-2 backdrop-blur-xl md:hidden">
        <div className="grid grid-cols-4 gap-1">
          {[
            { href: reservationLinks.phone, icon: "TEL", label: t("phone") },
            { href: reservationLinks.tabelog, icon: "TB", label: t("tabelog") },
            { href: reservationLinks.hotpepper, icon: "HP", label: t("hotpepper") },
            { href: reservationLinks.instagram, icon: "IG", label: "Instagram" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-2xl bg-white/10 px-1 py-2.5 text-center text-[10px] font-black leading-tight text-white"
            >
              <span
                className="mb-1 block text-[11px] tracking-wide text-[#8be7ff]"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

/* ─── Footer ─────────────────────────────────────────────────────────── */
function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  return (
    <footer className="border-t border-white/10 bg-[#07050499] px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <p className="text-xl font-black tracking-[0.16em] text-white">{siteInfo.name}</p>
            <p className="mt-3 text-sm leading-7 text-[#f7e7c8]/60">{t("copy")}</p>
            <div className="mt-5 space-y-2 text-sm text-[#f7e7c8]/70">
              <p>📍 {siteInfo.address}</p>
              <p>🕐 {siteInfo.hours}</p>
              <a
                href={reservationLinks.phone}
                className="block transition hover:text-[#08b9e6]"
              >
                📞 {siteInfo.phone}
              </a>
            </div>
          </div>

          {/* Nav links */}
          <div>
            <p className="mb-4 text-xs font-black tracking-[0.2em] text-[#8be7ff]">MENU</p>
            <ul className="space-y-3 text-sm font-bold text-[#f7e7c8]/70">
              {[
                { href: "#menu", label: tNav("menu") },
                { href: "#reservation", label: tNav("reservation") },
                { href: "#instagram", label: tNav("instagram") },
                { href: "#access", label: tNav("access") },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="transition hover:text-[#08b9e6]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Reserve */}
          <div>
            <p className="mb-4 text-xs font-black tracking-[0.2em] text-[#8be7ff]">RESERVE</p>
            <div className="space-y-3">
              <ReservationButton
                href={reservationLinks.phone}
                icon="TEL"
                label={t("reservation")}
              />
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-[#f7e7c8]/40">
          © {new Date().getFullYear()} {siteInfo.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

/* ─── LandingPageContent ─────────────────────────────────────────────── */
function LandingPageContent() {
  return (
    <>
      <ScrollProgressBar />
      <SiteHeader />
      <main>
        <Hero />
        <Features />
        <MenuSection />
        <ReservationSection />
        <InstagramSection />
        <GallerySection />
        <TravelGuideSection />
        <AccessSection />
        <Reviews />
        <FaqSection />
        <Footer />
        <FloatingCTA />
        <ScrollToTopButton />
      </main>
    </>
  );
}

export default function LandingPage() {
  return (
    <I18nProvider>
      <LandingPageContent />
    </I18nProvider>
  );
}
