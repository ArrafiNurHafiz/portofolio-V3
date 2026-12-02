import { useState, useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Youtube,
  Instagram,
  Music2,
  Mail,
  MapPin,
  Code2,
  ShieldCheck,
  Bot,
  Terminal,
  ExternalLink,
  Award,
  ArrowRight,
  Plus,
  X,
} from "lucide-react";
import hero from "@/assets/hero.jpg";
import heroPortrait from "@/assets/hero-portrait.jpg";
import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import { translations, type Lang } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arrafi Nur Hafiz — Software Engineer, Full-Stack Developer & AI Engineer" },
      {
        name: "description",
        content:
          "Portfolio & work by Arrafi Nur Hafiz: Software Engineering, Full-Stack Web Architecture, AI Engineering, Application Security, and DevOps.",
      },
      { property: "og:title", content: "Arrafi Nur Hafiz — Portfolio" },
      {
        property: "og:description",
        content: "Software Engineer, Full-Stack Developer, and AI Engineer.",
      },
    ],
  }),
  component: Index,
});

const pillarIcons = [Code2, ShieldCheck, Bot, Terminal];

const projectMedia = [
  { img: p1, link: "https://nutrishare.web.id" },
  { img: p2, link: "https://ruang.rapsdev.web.id" },
  { img: hero, link: "https://github.com/ArrafiNurHafiz/AutoSec-Patch" },
];

const navIds = [
  "beranda",
  "tentang",
  "keahlian",
  "proyek",
  "pengalaman",
  "prestasi",
  "kontak",
] as const;

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/ArrafiNurHafiz" },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/arrafinurhafiz",
  },
  { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/@RapyTech" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/affiizzz/" },
  { icon: Music2, label: "TikTok", href: "https://www.tiktok.com/@arrafinurhz" },
  { icon: Mail, label: "Email", href: "mailto:arrafinur3@gmail.com" },
];

function SectionHead({ num, title, note }: { num: string; title: string; note: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b-2 border-ink pb-2 md:mb-10">
      <div className="flex items-center gap-3">
        <span className="bg-hazard px-1.5 py-1 font-mono text-[10px] font-bold leading-none text-white">
          §{num}
        </span>
        <h2 className="font-display text-xl uppercase leading-none tracking-[-0.02em] sm:text-2xl md:text-4xl">
          {title}
        </h2>
      </div>
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint md:text-[11px]">
        [ {note} ]
      </span>
    </div>
  );
}

function Crosshair({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const pos = {
    tl: "left-1 top-1",
    tr: "right-1 top-1",
    bl: "bottom-1 left-1",
    br: "bottom-1 right-1",
  }[position];
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute ${pos} z-20 font-mono text-sm leading-none text-ink`}
    >
      +
    </span>
  );
}

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

function Index() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("en");

  const t = translations[lang];

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio_lang");
    if (saved === "en" || saved === "id") {
      setLang(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("portfolio_lang", lang);
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === "en" ? "id" : "en"));

  useGSAP(
    () => {
      ScrollTrigger.create({
        start: "160px top",
        onEnter: () => setScrolled(true),
        onLeaveBack: () => setScrolled(false),
      });

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (progressBarRef.current) {
          gsap.fromTo(
            progressBarRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.12,
              },
            },
          );
        }

        // 1. Snappy editorial hero entrance timeline
        const heroTl = gsap.timeline({ defaults: { ease: "expo.out" } });
        heroTl
          .from(".hero-title > span > span", {
            yPercent: 110,
            duration: 0.72,
            stagger: 0.08,
            clearProps: "transform",
          })
          .from(
            "#beranda p, #beranda .btn-fill, #beranda .btn-line",
            {
              y: 18,
              opacity: 0,
              duration: 0.52,
              stagger: 0.05,
              clearProps: "opacity,transform",
            },
            "-=0.45",
          )
          .from(
            "#beranda figure",
            {
              opacity: 0,
              y: 44,
              scale: 0.9,
              rotation: -6,
              duration: 0.85,
              ease: "back.out(1.25)",
              clearProps: "opacity,transform",
            },
            "-=0.55",
          )
          .from(
            ".hero-stickers span",
            {
              scale: 0,
              rotation: -45,
              opacity: 0,
              duration: 0.5,
              stagger: 0.08,
              ease: "back.out(1.8)",
              clearProps: "opacity,scale,rotation",
            },
            "-=0.6",
          );

        gsap.to(".hero-stickers span", {
          y: -10,
          rotation: "+=6",
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.35,
          delay: 0.8,
        });

        // 2. Scroll parallax depth on hero portrait & stickers
        gsap.to("#beranda figure", {
          yPercent: -8,
          rotation: 6,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: "#beranda",
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });

        gsap.to(".hero-stickers", {
          yPercent: -22,
          ease: "none",
          scrollTrigger: {
            trigger: "#beranda",
            start: "top top",
            end: "bottom top",
            scrub: 0.4,
          },
        });

        // 3. Work marquee with scroll-velocity timeScale boost
        const marqueeTween = gsap.to(".work-marquee-track", {
          xPercent: -100,
          duration: 18,
          ease: "none",
          repeat: -1,
        });

        let speedResetTimer: ReturnType<typeof setTimeout> | undefined;
        ScrollTrigger.create({
          trigger: ".work-marquee",
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const boost = Math.min(3.5, 1 + Math.abs(self.getVelocity()) / 900);
            gsap.to(marqueeTween, { timeScale: boost, duration: 0.18, overwrite: true });
            clearTimeout(speedResetTimer);
            speedResetTimer = setTimeout(() => {
              gsap.to(marqueeTween, { timeScale: 1, duration: 0.6, ease: "power2.out" });
            }, 120);
          },
        });

        // 4. Dynamic card pop-in & editorial section reveals
        gsap.utils.toArray<HTMLElement>("main > section:not(#beranda)").forEach((section) => {
          const heading = section.querySelector("h2");
          const cards = section.querySelectorAll(":scope > .grid > *");
          const listItems = section.querySelectorAll("ol > *");

          if (heading) {
            gsap.from(heading, {
              y: 26,
              opacity: 0,
              duration: 0.55,
              ease: "expo.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: section,
                start: "top 88%",
                once: true,
              },
            });
          }

          if (cards.length) {
            gsap.from(cards, {
              opacity: 0,
              y: 34,
              scale: 0.94,
              rotation: (i: number) => (i % 2 === 0 ? -2.2 : 2.2),
              duration: 0.65,
              stagger: 0.07,
              ease: "back.out(1.2)",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: section,
                start: "top 84%",
                once: true,
              },
            });
          }

          if (listItems.length) {
            gsap.from(listItems, {
              opacity: 0,
              x: -24,
              duration: 0.55,
              stagger: 0.08,
              ease: "expo.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: section,
                start: "top 84%",
                once: true,
              },
            });
          }
        });

        return () => clearTimeout(speedResetTimer);
      });

      // 5. Tactile hover micro-interactions on fine-pointer devices
      mm.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
        () => {
          const cleanups: Array<() => void> = [];

          gsap.utils
            .toArray<HTMLElement>("main > section:not(#beranda) > .grid > *")
            .forEach((card) => {
              const onEnter = () =>
                gsap.to(card, { y: -4, scale: 1.01, duration: 0.22, ease: "power2.out" });
              const onLeave = () =>
                gsap.to(card, { y: 0, scale: 1, duration: 0.28, ease: "power2.out" });
              card.addEventListener("mouseenter", onEnter);
              card.addEventListener("mouseleave", onLeave);
              cleanups.push(() => {
                card.removeEventListener("mouseenter", onEnter);
                card.removeEventListener("mouseleave", onLeave);
              });
            });

          gsap.utils.toArray<HTMLElement>(".btn-fill, .btn-line").forEach((btn) => {
            const onEnter = () =>
              gsap.to(btn, { scale: 1.025, duration: 0.18, ease: "power2.out" });
            const onLeave = () => gsap.to(btn, { scale: 1, duration: 0.22, ease: "power2.out" });
            const onDown = () => gsap.to(btn, { scale: 0.97, duration: 0.1, ease: "power2.out" });
            btn.addEventListener("mouseenter", onEnter);
            btn.addEventListener("mouseleave", onLeave);
            btn.addEventListener("pointerdown", onDown);
            btn.addEventListener("pointerup", onEnter);
            cleanups.push(() => {
              btn.removeEventListener("mouseenter", onEnter);
              btn.removeEventListener("mouseleave", onLeave);
              btn.removeEventListener("pointerdown", onDown);
              btn.removeEventListener("pointerup", onEnter);
            });
          });

          return () => cleanups.forEach((fn) => fn());
        },
      );
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className="portfolio relative min-h-[100dvh] w-full bg-paper text-ink">
      <div className="portfolio-ticker" aria-hidden="true">
        <div>{t.ticker}</div>
        <div>{t.ticker}</div>
      </div>
      {/* Mechanical static across the sheet */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] bg-noise opacity-60 mix-blend-multiply"
      />

      {/* Reading progress — hazard red on carbon track */}
      <div aria-hidden="true" className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-ink/15">
        <div ref={progressBarRef} className="h-full origin-left scale-x-0 bg-hazard" />
      </div>

      {/* Header: brand rail + numbered section index */}
      <header
        className={`sticky top-0 z-40 border-b-2 border-ink bg-paper${scrolled ? " is-scrolled" : ""}${menuOpen ? " menu-open" : ""}`}
      >
        <div className="mx-auto flex h-12 max-w-[1400px] items-center justify-between px-4 sm:px-6">
          <a href="#beranda" className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-3.5 w-3.5 bg-hazard" />
            <span className="font-display text-sm uppercase tracking-[-0.01em] sm:text-base">
              Arrafi Nur Hafiz
            </span>
            <span className="hidden font-mono text-[10px] tracking-widest text-ink-faint sm:inline">
              ™
            </span>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint lg:inline">
              REV 2.6
            </span>
            <button
              type="button"
              onClick={toggleLang}
              className="portfolio-lang-toggle"
              aria-label={
                lang === "en" ? "Switch language to Indonesian" : "Ganti bahasa ke Inggris"
              }
              title={lang === "en" ? "Switch to Indonesian" : "Switch to English"}
            >
              <span className={lang === "en" ? "opacity-100" : "opacity-45"}>EN</span>
              <span aria-hidden="true" className="opacity-35">
                /
              </span>
              <span className={lang === "id" ? "opacity-100" : "opacity-45"}>ID</span>
            </button>
            <button
              type="button"
              className="portfolio-menu-toggle"
              aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
              aria-expanded={menuOpen}
              aria-controls="portfolio-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={21} /> : <Plus size={21} />}
            </button>
            <a href="#kontak" className="btn-fill !px-3 !py-1.5 !text-[11px]">
              {t.header.contactCta} <ArrowUpRight size={12} />
            </a>
          </div>
        </div>

        <nav
          id="portfolio-navigation"
          aria-label="Section index"
          className="flex overflow-x-auto border-t border-ink bg-paper-2"
        >
          {navIds.map((id, i) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
              className="flex shrink-0 items-center gap-1.5 border-r border-ink px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink transition-colors last:border-r-0 hover:bg-ink hover:text-paper sm:text-[11px]"
            >
              <span className="text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
              {t.nav[id]}
            </a>
          ))}
        </nav>
      </header>

      {/* The sheet */}
      <main className="relative z-10 mx-auto max-w-[1400px] border-x-2 border-ink">
        <Crosshair position="tl" />
        <Crosshair position="tr" />
        <Crosshair position="bl" />
        <Crosshair position="br" />

        {/* HERO / OPERATOR PLATE */}
        <section
          id="beranda"
          data-reveal
          className="border-b-2 border-ink px-4 py-8 sm:px-6 md:px-10 md:py-12"
        >
          <div className="hero-stickers" aria-hidden="true">
            <span>
              <Code2 size={27} />
            </span>
            <span>
              <ShieldCheck size={26} />
            </span>
            <span>
              <Bot size={25} />
            </span>
          </div>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-ink/30 pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint md:text-[11px]">
            <span>DOC-ID / ANH-PORT-2026</span>
            <span className="hidden sm:inline">LAT -7.7956° / LON 110.3695°</span>
            <span className="hidden md:inline">SHEET 01 / 01</span>
            <span className="bg-hazard px-2 py-0.5 font-bold text-white">{t.hero.status}</span>
          </div>

          <div className="grid gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-7">
              <span className="inline-block bg-hazard px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                {t.hero.roleBadge}
              </span>

              <h1
                aria-label="Arrafi Nur Hafiz"
                className="hero-title mt-5 font-display text-[clamp(3rem,10vw,8.5rem)] uppercase leading-[0.85] tracking-[-0.045em]"
              >
                <span aria-hidden="true">
                  <span>Arrafi</span>
                </span>
                <span aria-hidden="true">
                  <span>Nur</span>
                </span>
                <span aria-hidden="true">
                  <span>Hafiz</span>
                </span>
              </h1>

              <div className="mt-6 flex h-2 w-full max-w-md" aria-hidden="true">
                <div className="h-full w-1/3 bg-hazard" />
                <div className="h-full flex-1 bg-ink" />
              </div>

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink-soft md:text-base">
                {t.hero.bio}
              </p>

              <div className="mt-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                <MapPin size={13} className="shrink-0" />
                <span>{t.hero.location}</span>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#proyek" className="btn-fill">
                  {t.hero.viewProjects} <ArrowRight size={14} />
                </a>
                <a
                  href="/CV_Arrafi_Nur_Hafiz.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-line"
                >
                  {t.hero.downloadCv} <ExternalLink size={13} />
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-ink/30 pt-5">
                <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint">
                  Channels ///
                </span>
                {socials.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    title={label}
                    className="flex h-9 w-9 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-paper"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-5">
              <figure className="relative border-2 border-ink bg-paper p-2">
                <span
                  aria-hidden="true"
                  className="absolute -left-2 -top-3 font-mono text-sm leading-none text-ink"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="absolute -right-2 -top-3 font-mono text-sm leading-none text-ink"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-3 -left-2 font-mono text-sm leading-none text-ink"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-3 -right-2 font-mono text-sm leading-none text-ink"
                >
                  +
                </span>

                <div className="halftone aspect-square w-full overflow-hidden border border-ink">
                  <img
                    src={heroPortrait}
                    alt="Arrafi Nur Hafiz"
                    width={1200}
                    height={1600}
                    className="h-full w-full object-cover"
                  />
                </div>

                <figcaption className="mt-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em]">
                  <span className="text-ink-faint">FIG. 01 — OPERATOR / PLATE A</span>
                  <span className="flex items-center gap-1.5 font-bold text-ink">
                    <span aria-hidden="true" className="h-2 w-2 bg-hazard" />
                    {t.hero.available}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* OVERVIEW PILLARS */}
        <section data-reveal className="border-b-2 border-ink px-4 py-8 sm:px-6 md:px-10 md:py-12">
          <div className="grid gap-px border-2 border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
            {t.pillars.map((item, idx) => {
              const Icon = pillarIcons[idx] ?? Code2;
              return (
                <div
                  key={item.title}
                  className="flex flex-col justify-between bg-paper p-5 transition-colors hover:bg-paper-2"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center border border-ink">
                        <Icon size={16} />
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.12em] text-ink-faint">
                        {String(idx + 1).padStart(2, "0")} / 04
                      </span>
                    </div>
                    <h3 className="font-display text-sm uppercase leading-tight tracking-[-0.01em] md:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-soft">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* TENTANG SAYA */}
        <section
          id="tentang"
          data-reveal
          className="border-b-2 border-ink px-4 py-8 sm:px-6 md:px-10 md:py-12"
        >
          <SectionHead num="02" title={t.about.sectionTitle} note={t.about.sectionNote} />

          <div className="grid gap-px border-2 border-ink bg-ink md:grid-cols-12">
            <div className="bg-paper p-3 md:col-span-5">
              <div className="halftone aspect-[4/5] w-full overflow-hidden border border-ink">
                <img
                  src={heroPortrait}
                  alt="Arrafi Nur Hafiz"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                <span>FIG. 02 — PROFILE / PLATE B</span>
                <span>1200 × 1600</span>
              </div>
            </div>

            <div className="bg-paper p-6 md:col-span-7 md:p-8">
              <span className="inline-block bg-hazard px-2 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                [ INTRO_DOSSIER ]
              </span>
              <h3 className="mt-3 font-display text-lg uppercase leading-[1.1] tracking-[-0.015em] md:text-2xl lg:text-3xl">
                {t.about.headline}
              </h3>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
                <p>{t.about.p1}</p>
                <p>{t.about.p2}</p>
              </div>

              <dl className="mt-6 grid grid-cols-1 gap-4 border-t-2 border-ink pt-4 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint">
                    {t.about.eduLabel}
                  </dt>
                  <dd className="mt-1.5 font-display text-sm uppercase leading-tight">
                    {t.about.eduValue}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint">
                    {t.about.roleLabel}
                  </dt>
                  <dd className="mt-1.5 font-display text-sm uppercase leading-tight">
                    {t.hero.roleBadge}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* KEAHLIAN / TECH STACK */}
        <section
          id="keahlian"
          data-reveal
          className="border-b-2 border-ink px-4 py-8 sm:px-6 md:px-10 md:py-12"
        >
          <SectionHead num="03" title={t.skills.sectionTitle} note={t.skills.sectionNote} />

          <div className="grid gap-px border-2 border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
            {t.skills.categories.map((stack, i) => (
              <div key={stack.category} className="flex flex-col bg-paper">
                <div className="flex items-center justify-between bg-ink px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-paper">
                  <span>{stack.category}</span>
                  <span aria-hidden="true" className="text-paper/60">
                    0{i + 1}
                  </span>
                </div>
                <ul className="flex-1 divide-y divide-ink/25">
                  {stack.items.map((tech) => (
                    <li
                      key={tech}
                      className="flex items-center gap-3 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.08em]"
                    >
                      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-hazard" />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div aria-hidden="true" className="mt-6 h-8 w-full border border-ink barcode" />
        </section>

        {/* PROYEK PILIHAN */}
        <section
          id="proyek"
          data-reveal
          className="border-b-2 border-ink px-4 py-8 sm:px-6 md:px-10 md:py-12"
        >
          <SectionHead num="04" title={t.projects.sectionTitle} note={t.projects.sectionNote} />

          <div className="grid gap-px border-2 border-ink bg-ink md:grid-cols-3">
            {t.projects.items.map((project, idx) => {
              const media = projectMedia[idx];
              return (
                <article key={project.title} className="group flex flex-col bg-paper">
                  <div className="relative aspect-[16/10] border-b-2 border-ink">
                    <div className="halftone h-full w-full overflow-hidden">
                      <img
                        src={media?.img ?? p1}
                        alt={project.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="absolute left-0 top-0 z-10 bg-hazard px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-white">
                      {project.tag}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint">
                      UNIT / D-0{idx + 1}
                    </span>
                    <h3 className="mt-2 font-display text-lg uppercase leading-none tracking-[-0.01em] md:text-xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-ink-soft">{project.desc}</p>
                  </div>

                  <a
                    href={media?.link ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto flex items-center justify-between border-t-2 border-ink px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-colors group-hover:bg-hazard group-hover:text-white"
                  >
                    <span>{t.projects.cta}</span>
                    <ArrowUpRight size={14} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        {/* PENGALAMAN & REKAM JEJAK */}
        <div className="work-marquee" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className="work-marquee-track" key={copy}>
              <span>FULL-STACK</span>
              <span>SECURITY</span>
              <span>AI &amp; AUTOMATION</span>
            </div>
          ))}
        </div>
        <section
          id="pengalaman"
          data-reveal
          className="border-b-2 border-ink px-4 py-8 sm:px-6 md:px-10 md:py-12"
        >
          <SectionHead num="05" title={t.experience.sectionTitle} note={t.experience.sectionNote} />

          <ol className="border-2 border-ink">
            {t.experience.items.map((exp, idx) => (
              <li
                key={exp.role}
                className="grid gap-3 border-b border-ink p-5 last:border-b-0 md:grid-cols-12 md:gap-6 md:p-6"
              >
                <div className="md:col-span-3">
                  <span className="inline-block bg-ink px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.1em] text-paper">
                    EXP.0{idx + 1}
                  </span>
                  <data
                    value={exp.value}
                    className="mt-2 block font-mono text-xs font-bold uppercase tracking-[0.08em] text-ink"
                  >
                    {exp.period}
                  </data>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-display text-base uppercase leading-tight tracking-[-0.01em] md:text-lg">
                    {exp.role}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-ink-soft">
                    {exp.place}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-soft">{exp.detail}</p>
                  {exp.highlights && (
                    <ul className="mt-3 space-y-1.5 border-t border-ink/20 pt-3">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-soft"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-hazard"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* PRESTASI & PENGHARGAAN */}
        <section
          id="prestasi"
          data-reveal
          className="border-b-2 border-ink px-4 py-8 sm:px-6 md:px-10 md:py-12"
        >
          <SectionHead
            num="06"
            title={t.achievements.sectionTitle}
            note={t.achievements.sectionNote}
          />

          <div className="grid gap-px border-2 border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
            {t.achievements.items.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between bg-paper p-5 transition-colors hover:bg-paper-2"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <data
                      value={item.year}
                      className="font-display text-4xl leading-none tracking-[-0.03em] text-hazard"
                    >
                      {item.year}
                    </data>
                    <Award size={16} className="text-ink" />
                  </div>
                  <h3 className="mt-4 font-display text-sm uppercase leading-tight tracking-[-0.01em]">
                    {item.title}
                  </h3>
                  <span className="mt-3 inline-block bg-ink px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-paper">
                    {item.role}
                  </span>
                </div>
                <p className="mt-4 border-t border-ink/30 pt-3 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-faint">
                  {item.org}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* KONTAK & HUBUNGI */}
        <section
          id="kontak"
          data-reveal
          className="border-b-2 border-ink px-4 py-8 sm:px-6 md:px-10 md:py-12"
        >
          <SectionHead num="07" title={t.contact.sectionTitle} note={t.contact.sectionNote} />

          <div className="grid gap-px border-2 border-ink bg-ink md:grid-cols-12">
            <div className="bg-paper p-6 md:col-span-7 md:p-8">
              <h3 className="font-display text-[clamp(1.6rem,4vw,3rem)] uppercase leading-[0.95] tracking-[-0.03em]">
                {t.contact.headline}
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-soft">
                {t.contact.desc}
              </p>

              <dl className="mt-6 space-y-3 border-t-2 border-ink pt-4 font-mono text-xs uppercase tracking-[0.06em]">
                <div className="flex gap-3">
                  <dt className="w-16 shrink-0 text-ink-faint">[ MAIL ]</dt>
                  <dd>
                    <a
                      href="mailto:arrafinur3@gmail.com"
                      className="underline decoration-ink/40 underline-offset-4 hover:decoration-hazard"
                    >
                      arrafinur3@gmail.com
                    </a>
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-16 shrink-0 text-ink-faint">[ TELP ]</dt>
                  <dd>
                    <a
                      href="https://wa.me/6285927274835"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-ink/40 underline-offset-4 hover:decoration-hazard"
                    >
                      +62 859-2727-4835 (WhatsApp)
                    </a>
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-16 shrink-0 text-ink-faint">[ LOC ]</dt>
                  <dd>Yogyakarta, Indonesia</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col gap-3 bg-paper p-6 md:col-span-5 md:p-8">
              <a href="mailto:arrafinur3@gmail.com" className="btn-fill w-full justify-between">
                {t.contact.sendEmail} <ArrowRight size={14} />
              </a>
              <a
                href="https://wa.me/6285927274835"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-line w-full justify-between"
              >
                {t.contact.whatsapp} <ArrowUpRight size={14} />
              </a>
              <a
                href="/CV_Arrafi_Nur_Hafiz.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-line w-full justify-between"
              >
                {t.contact.downloadResume} <ExternalLink size={13} />
              </a>

              <div aria-hidden="true" className="mt-auto pt-6">
                <div className="h-14 w-full border border-ink barcode" />
                <p className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                  <span>REF / ANH-MRP-01</span>
                  <span>REV 2.6</span>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer — inverted plate */}
      <footer className="relative z-10">
        <div aria-hidden="true" className="h-3 w-full hazard-band" />
        <div className="bg-ink px-4 py-8 text-paper sm:px-6 md:px-10">
          <div className="mx-auto flex max-w-[1400px] flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-display text-xl uppercase tracking-[-0.02em]">
                Arrafi Nur Hafiz<span className="text-hazard">®</span>
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/60">
                {t.footer.copyright}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  title={label}
                  className="flex h-9 w-9 items-center justify-center border border-paper/40 text-paper transition-colors hover:border-hazard hover:bg-hazard hover:text-white"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>

            <div aria-hidden="true" className="h-8 w-40 border border-paper/40 barcode-light" />
          </div>
        </div>
      </footer>
    </div>
  );
}
