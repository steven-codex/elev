import { useState } from 'react';
import { ArrowRight, Check, Lock, RotateCcw, ShieldCheck } from 'lucide-react';
import { Reveal } from '../motion';
import { useLang } from '../i18n';
import { SITE, TRUST } from '../data/landingData';

export default function TrustSection() {
  const { t } = useLang();
  const [approved, setApproved] = useState(false);

  return (
    <section
      id="trust"
      className="py-16 sm:py-24 lg:py-28 bg-white border-t border-[#E2E8F0] relative overflow-hidden text-ink"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Heading + 4 Editorial Engineering Pillars */}
          <div className="lg:col-span-7">
            <Reveal y={24}>
              <h2 className="text-h2 lg:text-h2-lg font-medium text-ink text-balance">
                {t(TRUST.heading.lead)}{' '}
                <span className="bg-gradient-to-r from-[#418AC1] to-[#506DFD] bg-clip-text text-transparent inline-block">
                  {t(TRUST.heading.accent)}
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.1} y={16}>
              <p className="mt-4 text-lead text-ink-secondary max-w-[58ch] text-pretty">
                {t(TRUST.sub)}
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 border-t border-slate-200/80 pt-8">
              {TRUST.pillars.map((pillar) => (
                <div key={pillar.num} className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-label font-medium text-accent tabular-nums">
                      {pillar.num}
                    </span>
                    <h3 className="text-base font-medium text-ink tracking-tight">
                      {t(pillar.title)}
                    </h3>
                  </div>
                  <p className="text-body-sm text-ink-tertiary text-pretty">
                    {t(pillar.body)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Approval & Audit Guardrail Card */}
          <Reveal delay={0.14} y={24} className="lg:col-span-5">
            <div className="bg-[#F8FAFD] rounded-[32px] p-6 sm:p-7 border border-slate-200/80 shadow-[0_8px_32px_rgba(0,35,102,0.05)]">
              {/* Header */}
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200/70">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-7 h-7 rounded-xl bg-blue-50 text-accent border border-blue-200/70 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-ink tracking-tight truncate">
                    {t(TRUST.card.title)}
                  </span>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-medium shrink-0 transition-colors duration-200 ${
                    approved
                      ? 'bg-emerald-50 border-emerald-200/80 text-emerald-700'
                      : 'bg-amber-50 border-amber-200/80 text-amber-700'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      approved ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                  />
                  <span>{approved ? t(TRUST.card.approved) : t(TRUST.card.waiting)}</span>
                </span>
              </div>

              {/* Pending Action Card */}
              <div className="mt-4 rounded-2xl bg-white border border-slate-200/85 p-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-ink-tertiary">
                    {t(TRUST.card.payloadLabel)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-ink-tertiary">
                    <Lock className="w-3 h-3" aria-hidden="true" />
                    <span>NDA</span>
                  </span>
                </div>

                <p className="mt-1.5 text-sm font-medium text-ink">
                  {t(TRUST.card.payloadTitle)}
                </p>
                <p className="mt-0.5 text-xs text-ink-tertiary tabular-nums">
                  {t(TRUST.card.payloadMeta)}
                </p>

                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setApproved((prev) => !prev)}
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-[background-color,color,border-color,transform] duration-150 ease-out active:scale-[0.97] cursor-pointer ${
                      approved
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80 hover:bg-emerald-100/70'
                        : 'bg-[#0055FF] text-white hover:bg-[#0047D6] shadow-[0_4px_14px_rgba(0,85,255,0.28)]'
                    }`}
                  >
                    {approved ? (
                      <>
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t(TRUST.card.resetBtn)}</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                        <span>{t(TRUST.card.approveBtn)}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Action Log Trail */}
              <div className="mt-4 divide-y divide-slate-200/60">
                {TRUST.card.logs.map((item) => (
                  <div key={item.time} className="py-2.5 flex items-center gap-3">
                    <span className="text-[11px] font-mono text-ink-tertiary tabular-nums shrink-0">
                      {item.time}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-slate-300 shrink-0" />
                    <span className="text-xs text-ink-secondary leading-snug">
                      {t(item.text)}
                    </span>
                  </div>
                ))}

                {approved && (
                  <div className="py-2.5 flex items-center gap-3">
                    <span className="text-[11px] font-mono text-emerald-700 tabular-nums shrink-0">
                      {TRUST.card.approvedLog.time}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <span className="text-xs font-medium text-ink leading-snug">
                      {t(TRUST.card.approvedLog.text)}
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-3 mt-2 border-t border-slate-200/60">
                <p className="text-body-sm text-ink-tertiary text-pretty">
                  <strong className="font-semibold text-ink">{t(TRUST.card.footerLead)}</strong>
                  <span>{t(TRUST.card.footerRest)}</span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Founder Strip: Founder-led engineering card (concentric 32px outer = 16px pad + 16px inner) */}
        <Reveal delay={0.16} y={24} className="mt-12 sm:mt-16">
          <div className="bg-[#F8FAFD] rounded-[32px] p-4 sm:p-5 border border-slate-200/80 shadow-[0_6px_28px_rgba(0,35,102,0.04)] flex flex-col md:flex-row items-center gap-6 md:gap-8">
            <div className="w-full md:w-[220px] lg:w-[240px] shrink-0 overflow-hidden rounded-[16px] bg-slate-200/50 ring-1 ring-black/10 aspect-[4/4.4]">
              <img
                src="/images/steve-founder.webp"
                alt={t(TRUST.founder.alt)}
                width={681}
                height={1024}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top block"
              />
            </div>

            <div className="flex-1 min-w-0 px-2 pb-2 md:py-2 md:pr-4 text-left">
              <p className="text-label font-medium uppercase text-ink-tertiary">
                {t(TRUST.founder.eyebrow)}
              </p>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-h3 font-medium text-ink">
                  {TRUST.founder.name}
                </h3>
                <span className="text-sm font-medium text-accent">
                  {t(TRUST.founder.role)}
                </span>
              </div>
              <p className="mt-3 text-body text-ink-secondary max-w-[60ch] text-pretty">
                {t(TRUST.founder.bio)}
              </p>
              <div className="mt-5">
                <a
                  href={SITE.whatsapp(t(TRUST.founder.waPrefill))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200/90 text-ink text-xs sm:text-sm font-medium shadow-[0_2px_8px_rgba(0,0,0,0.03)] active:scale-[0.96] transition-[background-color,border-color,transform] duration-150"
                >
                  <span>{t(TRUST.founder.cta)}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
