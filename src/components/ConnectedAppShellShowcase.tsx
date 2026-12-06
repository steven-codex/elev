import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal, PerspectiveScrollTilt, useInView } from '../motion';
import { useLang } from '../i18n';
import { FINAL_CTA, PROCESS, SITE, TRUST } from '../data/landingData';

interface ProcessCardMeta {
  icon: string;
  glow: string;
  enterX: string;
  enterY: string;
  restY: string;
  restRot: string;
  delayMs: number;
  floatDelay: string;
}

const PROCESS_CARDS: ProcessCardMeta[] = [
  {
    icon: '/icon-notetaker-3d.png',
    glow: 'rgba(168, 85, 247, 0.18)',
    enterX: '160px',
    enterY: '96px',
    restY: '12px',
    restRot: '-5deg',
    delayMs: 90,
    floatDelay: '0s',
  },
  {
    icon: '/icon-velie-3d.png',
    glow: 'rgba(132, 204, 22, 0.2)',
    enterX: '54px',
    enterY: '112px',
    restY: '-6px',
    restRot: '-2deg',
    delayMs: 0,
    floatDelay: '-1.2s',
  },
  {
    icon: '/icon-scheduling-3d.png',
    glow: 'rgba(56, 189, 248, 0.22)',
    enterX: '-54px',
    enterY: '112px',
    restY: '-6px',
    restRot: '2deg',
    delayMs: 45,
    floatDelay: '-2.4s',
  },
  {
    icon: '/icon-payments-3d.png',
    glow: 'rgba(6, 182, 212, 0.2)',
    enterX: '-160px',
    enterY: '96px',
    restY: '12px',
    restRot: '5deg',
    delayMs: 135,
    floatDelay: '-3.6s',
  },
];

export default function ConnectedAppShellShowcase() {
  const { t } = useLang();
  const [revealed, setRevealed] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true);
      return;
    }

    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -60px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="process"
      className="relative z-10 w-full bg-transparent border-t border-[#E2E8F0] overflow-hidden select-none pt-16 sm:pt-24 lg:pt-24 pb-16 sm:pb-24 lg:pb-24 flex flex-col items-center"
    >
      {/* Perimeter Frame Tile Pattern with Soft Fade Mask */}
      <div
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,black_15%,transparent_82%)] [-webkit-mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,black_15%,transparent_82%)] opacity-40"
        aria-hidden="true"
      >
        <div className="grid grid-cols-6 sm:grid-cols-9 lg:grid-cols-12 gap-3.5 sm:gap-4 lg:gap-5 w-full max-w-[1600px] px-4">
          {Array.from({ length: 6 }).flatMap((_, r) =>
            Array.from({ length: 12 }).map((_, c) => {
              const isBorderTile = r < 2 || r >= 4 || c < 2 || c >= 10;
              return isBorderTile ? (
                <div
                  key={`${r}-${c}`}
                  className="w-full aspect-square rounded-[18px] sm:rounded-[22px] bg-[#E2E8F0]/50 border border-slate-200/40 backdrop-blur-[1px]"
                />
              ) : (
                <div key={`${r}-${c}`} className="w-full aspect-square opacity-0 pointer-events-none" />
              );
            })
          )}
        </div>
      </div>

      <div className="relative z-10 w-full max-w-[1540px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        {/* Centered Section Heading */}
        <h2 className="text-h2 lg:text-h2-lg font-medium text-ink text-balance text-center max-w-xl mx-auto">
          {t(PROCESS.heading)}
        </h2>

        {/* ====================================================================
            SPREAD & FLOATING PROCESS CARDS (Emerge from behind the dashboard)
            ==================================================================== */}
        <div
          ref={stageRef}
          data-motion-paused={!inView || undefined}
          className="relative z-10 w-full max-w-[780px] mx-auto mt-10 sm:mt-14 pointer-events-none"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-7 justify-items-center items-end max-w-[330px] sm:max-w-none mx-auto">
            {PROCESS.steps.map((step, i) => {
              const card = PROCESS_CARDS[i];

              return (
                <div
                  key={step.num}
                  data-revealed={revealed}
                  style={
                    {
                      '--enter-x': card.enterX,
                      '--enter-y': card.enterY,
                      '--rest-y': card.restY,
                      '--rest-rot': card.restRot,
                      transitionDelay: `${card.delayMs}ms`,
                    } as React.CSSProperties
                  }
                  className="process-card-reveal w-full flex justify-center"
                >
                  <div
                    className="process-card-float w-full flex justify-center"
                    style={{ animationDelay: card.floatDelay }}
                  >
                    <div
                      style={{
                        boxShadow: `0 18px 40px -12px ${card.glow}, 0 4px 12px rgba(15, 23, 42, 0.04)`,
                      }}
                      className="w-[140px] sm:w-[152px] lg:w-[164px] rounded-[24px] bg-white/95 backdrop-blur-md border border-slate-200/85 p-4 pb-6 sm:p-5 sm:pb-7 flex flex-col items-center text-center"
                    >
                      <img
                        src={card.icon}
                        alt={t(step.title)}
                        className="w-12 h-12 sm:w-14 sm:h-14 object-contain pointer-events-none"
                      />
                      <span className="mt-3 text-label font-medium uppercase text-accent tabular-nums">
                        {step.num}
                      </span>
                      <span className="mt-0.5 text-sm font-medium text-ink">
                        {t(step.title)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ====================================================================
            DASHBOARD APP SHELL (STATIC WEBP IMAGE, z-20 over the card base)
            ==================================================================== */}
        <PerspectiveScrollTilt
          initialRotateX={20}
          initialScale={0.94}
          initialY={36}
          perspective={1200}
          start="top 95%"
          end="center 72%"
          scrub={1.2}
          className="relative w-full max-w-[1220px] mx-auto z-20 pt-5 sm:pt-8 -mt-5 sm:-mt-8 lg:-mt-10"
        >
          {/* STACKED GLASS LAYER 2 (Backmost stacked card sheet) */}
          <div className="absolute top-0 inset-x-10 sm:inset-x-14 h-10 rounded-t-[28px] sm:rounded-t-[32px] bg-white/60 backdrop-blur-md pointer-events-none z-0" />

          {/* STACKED GLASS LAYER 1 (Middle stacked card sheet) */}
          <div className="absolute top-2.5 sm:top-3 inset-x-5 sm:inset-x-7 h-10 rounded-t-[26px] sm:rounded-t-[30px] bg-white/80 backdrop-blur-xl pointer-events-none z-10" />

          {/* FOREGROUND MAIN DASHBOARD IMAGE */}
          <div className="relative z-20 rounded-[22px] sm:rounded-[32px] bg-white border border-slate-200/80 shadow-[0_32px_90px_-20px_rgba(15,23,42,0.08),0_4px_24px_rgba(0,0,0,0.02)] overflow-hidden">
            <img
              src="/images/newseed-dashboard.webp"
              alt={`${SITE.brand} automation dashboard`}
              width={1220}
              height={670}
              loading="lazy"
              decoding="async"
              className="w-full h-auto block select-none pointer-events-none"
            />
          </div>
        </PerspectiveScrollTilt>

        {/* Mobile step details below dashboard so the floating cards still emerge cleanly above */}
        <ol role="list" className="sm:hidden select-text w-full max-w-xl mt-8 px-2 space-y-3.5 list-none">
          {PROCESS.steps.map((step) => (
            <li key={step.num} className="grid grid-cols-[2.25rem_1fr] gap-x-2.5">
              <span className="text-label font-medium uppercase text-accent tabular-nums pt-0.5">{step.num}</span>
              <div className="min-w-0">
                <span className="block text-body-sm font-medium text-ink">{t(step.title)}</span>
                <p className="text-caption text-ink-tertiary text-pretty">{t(step.body)}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* ====================================================================
            FINAL CTA (Cleanly separated below the dashboard image)
            ==================================================================== */}
        <Reveal delay={0.1} y={24} className="relative z-20 mt-16 sm:mt-20 lg:mt-24 flex flex-col items-center justify-center px-4 text-center select-text">
          <div className="mb-4 flex items-center justify-center transition-transform duration-300 hover:scale-105 active:scale-[0.96]">
            <img
              src="/elev-infinity-logo.png"
              alt={SITE.brand}
              className="h-10 sm:h-12 md:h-14 w-auto object-contain pointer-events-none drop-shadow-[0_8px_20px_rgba(0,85,255,0.22)]"
            />
          </div>

          <h2 className="text-display font-medium text-ink text-balance max-w-xl">
            {t(FINAL_CTA.heading)}
          </h2>

          <p className="text-body-sm text-ink-tertiary mt-2 max-w-[62ch] text-pretty">
            {t(FINAL_CTA.sub)}
          </p>

          <ol className="mt-4 w-full max-w-md space-y-2 text-left">
            {FINAL_CTA.agenda.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-ink-secondary font-normal leading-snug">
                <span className="text-accent tabular-nums shrink-0 font-medium">{String(i + 1).padStart(2, '0')}</span>
                <span>{t(item)}</span>
              </li>
            ))}
          </ol>

          <p className="mt-4 text-[11px] sm:text-xs text-ink-tertiary font-normal">
            {FINAL_CTA.timeZones.join(' · ')}
          </p>

          <div className="mt-4 inline-flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200/85 shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
            <img
              src="/images/steve-founder.webp"
              alt={TRUST.founder.name}
              width={28}
              height={28}
              loading="lazy"
              decoding="async"
              className="w-7 h-7 rounded-full object-cover object-top ring-1 ring-black/10 shrink-0"
            />
            <span className="text-xs font-medium text-ink-secondary">
              {t(FINAL_CTA.founderPill)}
            </span>
          </div>

          <a
            href={SITE.whatsapp(t(FINAL_CTA.waPrefill))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 bg-[#0055FF] hover:bg-[#0044CC] text-white text-xs sm:text-sm font-medium px-7 sm:px-8 py-3 sm:py-3.5 rounded-full flex items-center gap-2 shadow-[0_8px_24px_-4px_rgba(0,85,255,0.38)] active:scale-[0.96] transition-[background-color,box-shadow,transform] cursor-pointer border border-blue-400/30"
          >
            <span>{t(SITE.cta.primary)}</span>
            <ArrowRight className="w-4 h-4 stroke-[2.2]" />
          </a>

          <p className="mt-2.5 text-[11px] text-ink-tertiary font-normal">
            {t(FINAL_CTA.trust)}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
