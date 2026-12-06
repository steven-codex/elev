import type { ReactNode } from 'react';
import { ArrowUpRight, CheckCircle2, Compass, Layers, TrendingUp } from 'lucide-react';
import { Reveal, StaggerGroup } from '../motion';
import { useLang } from '../i18n';
import { ENGAGEMENT, SITE } from '../data/landingData';

interface TierConfig {
  id: 'audit' | 'build' | 'grow';
  name: string;
  price: string;
  unit: string;
  body: string;
  cta: string;
  href: string;
  icon: ReactNode;
  features: { en: string; id: string }[];
  footer: string;
  ribbon?: string;
  tiltClass: string;
  edgeVignette?: 'left' | 'right';
  featured?: boolean;
}

function PillIconBadge({ children }: { children: ReactNode }) {
  return (
    <span
      className="w-6 h-6 rounded-full bg-gradient-to-br from-[#60A5FA] via-[#2563EB] to-[#0047D6] shadow-[0_2px_10px_rgba(0,85,255,0.45),inset_0_1px_0_rgba(255,255,255,0.35)] flex items-center justify-center shrink-0 text-white"
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

function NewseedLoopMark() {
  return (
    <svg viewBox="0 0 18 10" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
      <path d="M5.2 2a3 3 0 1 0 0 6c2 0 3.4-6 5.6-6a3 3 0 1 1 0 6c-2.2 0-3.6-6-5.6-6Z" />
    </svg>
  );
}

function EngagementCard({ tier }: { tier: TierConfig }) {
  const { t } = useLang();
  const isFeatured = !!tier.featured;

  return (
    <div
      className={[
        'group/card relative w-full max-w-[400px] lg:max-w-none flex',
        isFeatured
          ? 'lg:w-[376px] xl:w-[392px] lg:z-20 lg:hover:z-30 lg:focus-within:z-30'
          : 'lg:w-[344px] xl:w-[360px] lg:z-10 lg:hover:z-30 lg:focus-within:z-30',
      ].join(' ')}
    >
      <article
        className={[
          'relative w-full rounded-lg overflow-hidden flex flex-col justify-between p-6 sm:p-7',
          'transition-[transform,border-color] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none',
          isFeatured
            ? 'border border-white/[0.16] shadow-[0_28px_84px_rgba(0,85,255,0.26),0_8px_24px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.16)] lg:group-hover/card:-translate-y-1.5 lg:group-hover/card:scale-[1.015] lg:group-hover/card:border-white/[0.24]'
            : 'border border-white/[0.09] shadow-[0_20px_56px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)] lg:group-hover/card:rotate-0 lg:group-hover/card:translate-y-1 lg:group-hover/card:scale-[1.015] lg:group-hover/card:border-white/[0.2] lg:group-focus-within/card:rotate-0 lg:group-focus-within/card:translate-y-1 lg:group-focus-within/card:scale-[1.015]',
          tier.tiltClass,
        ].join(' ')}
        style={{
          background: isFeatured
            ? 'linear-gradient(180deg, #0D121D 0%, #090C12 48%, #0B1630 100%)'
            : 'linear-gradient(180deg, #0B0D12 0%, #08090C 65%, #0A0D14 100%)',
        }}
      >
        {/* GPU-composited hover sheen (avoids repainting box-shadow on every frame) */}
        <div
          className="pointer-events-none absolute inset-0 rounded-lg opacity-0 lg:group-hover/card:opacity-100 transition-opacity duration-300 ease-out bg-[radial-gradient(120%_80%_at_50%_0%,rgba(59,130,246,0.12)_0%,transparent_65%)]"
          aria-hidden="true"
        />

        {/* Top-right specular flare behind the diagonal ribbon */}
        {isFeatured && (
          <div
            className="pointer-events-none absolute -top-10 -right-10 w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(219,234,254,0.34)_0%,rgba(59,130,246,0.18)_42%,transparent_72%)] blur-md"
            aria-hidden="true"
          />
        )}

        {/* Outer-edge vignette so side cards visually recede behind the center card */}
        {tier.edgeVignette && (
          <div
            className={`pointer-events-none hidden lg:block absolute inset-0 z-10 transition-opacity duration-300 ease-out lg:group-hover/card:opacity-0 ${
              tier.edgeVignette === 'left'
                ? 'bg-gradient-to-r from-[#020204]/70 via-[#020204]/20 to-transparent'
                : 'bg-gradient-to-l from-[#020204]/70 via-[#020204]/20 to-transparent'
            }`}
            aria-hidden="true"
          />
        )}

      {tier.ribbon && (
        <div
          className="pointer-events-none select-none absolute top-[22px] -right-[44px] w-[172px] rotate-45 py-1.5 text-center text-[11px] font-medium tracking-tight text-white/95 bg-gradient-to-r from-[#1D4ED8] via-[#0055FF] to-[#2563EB] border-y border-white/25 shadow-[0_6px_20px_rgba(0,85,255,0.5)] z-20"
          aria-hidden="true"
        >
          {tier.ribbon}
        </div>
      )}

      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 pl-1.5 pr-3.5 py-1 rounded-full bg-[#111520] border border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
          <PillIconBadge>{tier.icon}</PillIconBadge>
          <h3 className="text-xs font-medium text-white/90 tracking-tight">{tier.name}</h3>
        </div>

        <div className="mt-5 flex items-baseline gap-1.5 flex-wrap">
          <span className="text-3xl sm:text-[2.25rem] font-semibold text-white tracking-tight tabular-nums leading-none">
            {tier.price}
          </span>
          <span className="text-sm sm:text-base font-normal text-white/45 tracking-tight">
            {tier.unit}
          </span>
        </div>

        <p className="mt-3 text-[13px] leading-relaxed text-white/60 text-pretty min-h-[42px]">
          {tier.body}
        </p>

        <a
          href={tier.href}
          target="_blank"
          rel="noopener noreferrer"
          className={[
            'group/cta mt-5 inline-flex items-center justify-between gap-4 pl-5 pr-1.5 py-1.5 min-h-[46px] rounded-[14px] transition-[border-color,background-color,box-shadow,transform] duration-200 active:scale-[0.96] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090C12]',
            isFeatured
              ? 'bg-[#090D16]/90 border border-white/[0.16] hover:border-[#3B82F6]/65 shadow-[0_4px_20px_rgba(0,0,0,0.45)]'
              : 'bg-[#090B10]/90 border border-white/[0.11] hover:border-white/25',
          ].join(' ')}
        >
          <span className="text-[13px] font-medium text-white/90 whitespace-nowrap">
            {tier.cta}
          </span>
          <span
            className={[
              'w-8 h-8 rounded-[10px] flex items-center justify-center shrink-0 transition-[filter,background-color,transform] duration-200',
              isFeatured
                ? 'bg-gradient-to-br from-[#3B82F6] to-[#0055FF] text-white shadow-[0_0_20px_rgba(0,85,255,0.55)] group-hover/cta:brightness-110'
                : 'bg-[#121620] border border-white/[0.08] text-white/85 group-hover/cta:bg-[#1A2030] group-hover/cta:text-white',
            ].join(' ')}
            aria-hidden="true"
          >
            <ArrowUpRight className="w-4 h-4 stroke-[2] transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
          </span>
        </a>

        <div className="mt-6 rounded-md bg-white/[0.03] border border-white/[0.06] p-4 sm:p-5">
          <ul className="space-y-3">
            {tier.features.map((feature) => (
              <li key={feature.en} className="flex items-start gap-2.5 text-[13px] text-white/75 leading-snug">
                <CheckCircle2 className="w-4 h-4 text-white/70 stroke-[1.75] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t(feature)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="relative z-10 mt-4 pt-1 text-[11px] text-white/45 text-center">
        {tier.footer}
      </p>
      </article>
    </div>
  );
}

export default function PricingSection() {
  const { t } = useLang();

  const tiers: TierConfig[] = [
    {
      id: 'audit',
      name: t(ENGAGEMENT.audit.name),
      price: t(ENGAGEMENT.audit.price),
      unit: t(ENGAGEMENT.audit.unit),
      body: t(ENGAGEMENT.audit.body),
      cta: t(ENGAGEMENT.audit.cta),
      href: SITE.whatsapp(t(ENGAGEMENT.audit.waPrefill)),
      icon: <Compass className="w-3.5 h-3.5 stroke-[2]" />,
      features: ENGAGEMENT.audit.features,
      footer: t(ENGAGEMENT.audit.footer),
      tiltClass: 'lg:-rotate-[4.2deg] lg:translate-y-7',
      edgeVignette: 'left',
    },
    {
      id: 'build',
      name: t(ENGAGEMENT.build.name),
      price: t(ENGAGEMENT.build.price),
      unit: t(ENGAGEMENT.build.unit),
      body: t(ENGAGEMENT.build.body),
      cta: t(ENGAGEMENT.build.cta),
      href: SITE.whatsapp(t(ENGAGEMENT.build.waPrefill)),
      icon: <Layers className="w-3.5 h-3.5 stroke-[2]" />,
      features: ENGAGEMENT.build.features,
      footer: t(ENGAGEMENT.build.footer),
      ribbon: t(ENGAGEMENT.build.ribbon),
      tiltClass: 'lg:rotate-0',
      featured: true,
    },
    {
      id: 'grow',
      name: t(ENGAGEMENT.grow.name),
      price: t(ENGAGEMENT.grow.price),
      unit: t(ENGAGEMENT.grow.unit),
      body: t(ENGAGEMENT.grow.body),
      cta: t(ENGAGEMENT.grow.cta),
      href: SITE.whatsapp(t(ENGAGEMENT.grow.waPrefill)),
      icon: <TrendingUp className="w-3.5 h-3.5 stroke-[2]" />,
      features: ENGAGEMENT.grow.features,
      footer: t(ENGAGEMENT.grow.footer),
      tiltClass: 'lg:rotate-[4.2deg] lg:translate-y-7',
      edgeVignette: 'right',
    },
  ];

  return (
    <section
      id="pricing"
      className="py-20 sm:py-28 lg:py-32 bg-[#020204] text-white border-y border-white/[0.08] relative overflow-hidden"
    >
      {/* Focused stage spotlight behind the fanned cards */}
      <div
        className="pointer-events-none absolute left-1/2 top-[220px] sm:top-[240px] -translate-x-1/2 w-[714px] h-[714px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,85,255,0.22)_0%,rgba(59,130,246,0.12)_34%,rgba(2,2,4,0)_70%)] blur-2xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 opacity-35 bg-[linear-gradient(to_right,rgba(96,165,250,0.08)_1px,transparent_1px)] bg-[size:72px_100%]"
        style={{
          WebkitMaskImage: 'radial-gradient(ellipse 60% 80% at 50% 100%, black 15%, transparent 75%)',
          maskImage: 'radial-gradient(ellipse 60% 80% at 50% 100%, black 15%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 lg:mb-20 flex flex-col items-center">
          <Reveal y={16}>
            <div className="inline-flex items-center gap-2 pl-1.5 pr-4 py-1 rounded-full bg-[#0B0E15] border border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <PillIconBadge>
                <NewseedLoopMark />
              </PillIconBadge>
              <span className="text-xs font-medium text-white/85 tracking-tight">
                {t(ENGAGEMENT.eyebrow)}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08} y={24}>
            <h2 className="mt-6 text-h2 lg:text-h2-lg font-semibold text-white tracking-tight text-balance">
              {t(ENGAGEMENT.heading.lead)}{' '}
              <span className="bg-gradient-to-r from-[#93C5FD] via-[#60A5FA] to-[#3B82F6] bg-clip-text text-transparent inline-block">
                {t(ENGAGEMENT.heading.accent)}
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.14} y={16}>
            <p className="mt-4 text-lead text-white/60 max-w-[58ch] text-pretty mx-auto">
              {t(ENGAGEMENT.sub)}
            </p>
          </Reveal>
        </div>

        <StaggerGroup
          stagger={0.12}
          y={28}
          blur={6}
          startScale={0.97}
          className="flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-6 lg:gap-0 lg:-space-x-4 xl:-space-x-5 pt-2 pb-6 lg:pb-12"
        >
          {tiers.map((tier) => (
            <EngagementCard key={tier.id} tier={tier} />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
