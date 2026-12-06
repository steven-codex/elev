import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  MessageSquare,
  CheckCircle2,
  Users
} from 'lucide-react';
import MinimalistMotionStage from './MinimalistMotionStage';
import { Reveal, ImageReveal, LoopReplayButton, useLoopPlayback } from '../motion';
import { useLang } from '../i18n';
import { DECK, SERVICES } from '../data/landingData';

// Chart tabs map 1:1 to DECK.chart.sets (Chats, Leads, Hand-offs).
const CHART_TAB_ICONS = [
  (active: boolean) => (
    <MessageSquare className={`w-3.5 h-3.5 transition-colors duration-150 stroke-[2.2] shrink-0 ${active ? 'text-amber-500' : 'text-ink-tertiary group-hover/tab:text-ink-secondary'}`} />
  ),
  (active: boolean) => (
    <CheckCircle2 className={`w-3.5 h-3.5 transition-colors duration-150 stroke-[2.2] shrink-0 ${active ? 'text-emerald-500' : 'text-ink-tertiary group-hover/tab:text-ink-secondary'}`} />
  ),
  (active: boolean) => (
    <Users className={`w-3.5 h-3.5 transition-colors duration-150 stroke-[2.2] shrink-0 ${active ? 'text-rose-500' : 'text-ink-tertiary group-hover/tab:text-ink-secondary'}`} />
  )
];

const FEED_AVATAR_BG = [
  'bg-[#0055FF]',
  'bg-emerald-500',
  'bg-violet-500',
  'bg-amber-500',
];

function AgentsAtWorkCard() {
  const { t } = useLang();
  const feed = DECK.feed;

  return (
    <div className="bg-[#F8FAFD] rounded-[32px] p-6 sm:p-7 border border-slate-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_36px_rgba(0,85,255,0.08)] hover:border-blue-200 transition-[box-shadow,border-color] duration-300 flex flex-col justify-between relative overflow-hidden">
      {/* Header: stacked agent avatars + count + Live pill */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200/70">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center -space-x-1.5 shrink-0" aria-hidden="true">
            {feed.items.map((item, i) => (
              <span
                key={item.initials}
                className={`w-6 h-6 rounded-full ${FEED_AVATAR_BG[i]} ring-2 ring-[#F8FAFD] text-[9px] font-semibold text-white flex items-center justify-center`}
              >
                {item.initials}
              </span>
            ))}
          </div>
          <span className="text-[13px] sm:text-sm font-medium text-ink tracking-tight truncate">
            {t(feed.title)}
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-slate-200/85 shadow-[0_1px_2px_rgba(0,0,0,0.03)] text-[11px] font-medium text-emerald-700 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>{t(feed.live)}</span>
        </span>
      </div>

      {/* Live agent activity rows */}
      <div className="divide-y divide-slate-200/60 mt-1">
        {feed.items.map((item, i) => (
          <div
            key={item.time}
            className="py-2.5 first:pt-2.5 last:pb-0 flex items-center gap-2.5"
          >
            <span className="text-[11px] font-mono text-ink-tertiary tabular-nums shrink-0">
              {item.time}
            </span>

            <span
              className={`w-6 h-6 rounded-full ${FEED_AVATAR_BG[i]} text-[9px] font-semibold text-white flex items-center justify-center shrink-0`}
            >
              {item.initials}
            </span>

            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-medium text-ink leading-tight truncate">
                {t(item.agent)}
              </p>
              <p className="text-[11px] text-ink-tertiary leading-tight mt-0.5 truncate">
                {t(item.action)}
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-1.5">
              <span
                title={item.tool}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-slate-200/85 shadow-[0_1px_2px_rgba(0,0,0,0.03)] text-[10px] font-medium text-ink-secondary"
              >
                <span
                  aria-hidden="true"
                  className="w-3 h-3 shrink-0"
                  style={{
                    backgroundColor: item.color,
                    maskImage: `url(${item.icon})`,
                    WebkitMaskImage: `url(${item.icon})`,
                    maskSize: 'contain',
                    WebkitMaskSize: 'contain',
                    maskRepeat: 'no-repeat',
                    WebkitMaskRepeat: 'no-repeat',
                    maskPosition: 'center',
                    WebkitMaskPosition: 'center',
                  }}
                />
                <span className="hidden xl:inline">{item.tool}</span>
              </span>

              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-slate-200/85 text-[10px] font-medium text-emerald-700 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>{t(item.status)}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HoursSavedCard() {
  const { lang, t } = useLang();
  const [activeIndex, setActiveIndex] = useState(1);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const playback = useLoopPlayback(cardRef);

  const sets = DECK.chart.sets;
  const locale = lang === 'id' ? 'id-ID' : 'en-US';
  const formatValue = (value: number, hours: boolean) =>
    `${value.toLocaleString(locale, { maximumFractionDigits: hours ? 1 : 0 })}${hours ? ' h' : ''}`;

  // Bar heights are a percentage of the largest value in the active set.
  const current = sets[activeIndex];
  const maxValue = Math.max(...current.values);
  const bars = current.values.map((value) => (value / maxValue) * 100);
  const total = current.values.reduce((sum, value) => sum + value, 0);
  const bigValue = formatValue(total, current.hours);

  // Active auto-cycle showcase when user is idle (pauses on interaction or hover)
  // One cycle = one pass through every set. Stops after LOOP_CYCLES; "Play again" restarts it.
  useEffect(() => {
    if (isCardHovered || hasInteracted || !playback.enabled) return;
    let ticks = 0;
    const timer = setInterval(() => {
      ticks += 1;
      setActiveIndex((prev) => (prev + 1) % sets.length);
      if (ticks % sets.length === 0 && !playback.endCycle()) clearInterval(timer);
    }, 3200);

    return () => clearInterval(timer);
  }, [isCardHovered, hasInteracted, sets.length, playback.enabled, playback.endCycle]);

  return (
    <div
      onMouseEnter={() => setIsCardHovered(true)}
      onMouseLeave={() => setIsCardHovered(false)}
      ref={cardRef}
      className="relative bg-[#F8FAFD] rounded-[32px] p-6 sm:p-7 border border-slate-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col justify-between hover:shadow-[0_12px_36px_rgba(0,85,255,0.08)] hover:border-blue-200 transition-[box-shadow,border-color] duration-300 flex-1 overflow-hidden group min-h-[340px]"
    >
      <div className="relative z-10 flex-1 flex flex-col">
        {/* Top Row: card title & range */}
        <div className="flex items-start justify-between">
          <div>
            <span className="text-[13px] sm:text-[14px] font-normal text-ink-tertiary">
              {t(DECK.chart.title)}
            </span>

            {/* Dynamic Counter with Blur Shift Transition (Unconstrained layout) */}
            <div className="relative mt-1 min-h-[38px] sm:min-h-[44px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={bigValue}
                  initial={{ opacity: 0, y: 5, filter: 'blur(2px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -5, filter: 'blur(2px)' }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="text-h3 font-semibold text-ink tabular-nums leading-none whitespace-nowrap"
                >
                  {bigValue}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.04)] text-xs font-medium text-ink-secondary hover:text-ink hover:border-slate-300 enabled:active:scale-[0.96] transition-[border-color,color,transform] duration-150 cursor-pointer select-none"
          >
            <span>{t(DECK.chart.range)}</span>
            <ChevronDown className="w-3.5 h-3.5 text-ink-tertiary" />
          </button>
        </div>

        {/* Filter Tabs Segmented Control (Consistent 3-column grid matching the agent card) */}
        <div className="w-full grid grid-cols-3 gap-1 p-1 bg-[#EEF2F8] rounded-2xl border border-slate-200/60 mt-4 relative">
          {sets.map((set, index) => {
            const active = activeIndex === index;
            return (
              <button
                key={set.id}
                type="button"
                onClick={() => {
                  setHasInteracted(true);
                  setActiveIndex(index);
                }}
                aria-pressed={active}
                className={`group/tab relative z-10 flex items-center justify-center gap-1.5 py-2 px-1 rounded-xl text-xs border border-transparent transition-[color,transform] duration-150 cursor-pointer enabled:active:scale-[0.96] select-none ${
                          active ? 'text-ink font-medium' : 'text-ink-tertiary hover:text-ink'
                        }`}
              >
                {/* Sliding selected pill: shared layoutId keeps the spring between tabs */}
                {active && (
                  <motion.div
                    layoutId="activePayoutTabPill"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08),0_0_0_1px_rgba(10,13,20,0.06)]"
                  />
                )}
                {CHART_TAB_ICONS[index](active)}
                <span className="truncate">{t(set.label)}</span>
              </button>
            );
          })}
        </div>

        {/* Stadium Capsule Bar Chart (Clean, grid-free, luminous pills) */}
        <div className="h-40 sm:h-44 relative my-3 pt-5 flex items-end justify-between gap-2 sm:gap-2.5">
          {bars.map((fillPercent, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="flex-1 max-w-[42px] sm:max-w-[46px] h-full flex flex-col items-center justify-end relative group/bar cursor-pointer"
              >
                {/* Tooltip on Hover */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 4, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 2, scale: 0.94 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                      className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#0A0D14] text-white text-[10px] font-mono px-2 py-0.5 rounded-lg shadow-lg z-30 whitespace-nowrap tabular-nums pointer-events-none border border-white/10"
                    >
                      {formatValue(current.values[index], current.hours)}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Stadium Track (Outer Pill Housing) */}
                <div className="w-full flex-1 max-h-[140px] sm:max-h-[150px] rounded-full bg-[#EBF1FA]/80 border border-slate-200/50 p-1 flex flex-col justify-end overflow-hidden transition-[background-color,border-color,transform] duration-200 group-hover/bar:bg-[#E2ECF8] group-hover/bar:border-blue-300/70 group-hover/bar:-translate-y-0.5 shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)]">
                  {/* Filled Inner Pill */}
                  <motion.div
                    initial={false}
                    animate={{ height: `${fillPercent}%` }}
                    transition={{
                      type: 'spring',
                      stiffness: 280,
                      damping: 24,
                      delay: index * 0.035
                    }}
                    className="w-full rounded-full relative overflow-hidden transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-200 group-hover/bar:shadow-[0_4px_16px_rgba(0,85,255,0.4)]"
                    style={{
                      background: isHovered
                        ? 'linear-gradient(180deg, #60A5FA 0%, #2563EB 50%, #0055FF 100%)'
                        : 'linear-gradient(180deg, #3B82F6 0%, #1D4ED8 60%, #0055FF 100%)',
                      boxShadow: '0 2px 8px rgba(0,85,255,0.22), inset 0 1px 1px rgba(255,255,255,0.6)'
                    }}
                  >
                    {/* Subtle Top Specular Sheen */}
                    <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-b from-white/60 to-transparent rounded-t-full pointer-events-none" />
                  </motion.div>
                </div>

                {/* Day of Week Label */}
                <span className="text-[10px] sm:text-[11px] font-mono text-ink-tertiary mt-2 transition-colors duration-150 group-hover/bar:text-accent group-hover/bar:font-medium select-none">
                  {t(DECK.chart.days)[index]}
                </span>
              </div>
            );
          })}
        </div>

      </div>

      {/* Bottom Footer Description with Faint Divider */}
      {/* Play again sits beside the note, so it never covers the chart. */}
      <div className="relative z-10 pt-4 border-t border-slate-200/60 mt-auto flex min-h-8 items-end justify-between gap-4">
        <p className="text-body-sm text-ink-tertiary max-w-[62ch] text-pretty">
          <strong className="font-semibold text-ink">{t(DECK.chart.footerLead)}</strong>
          <span>{t(DECK.chart.footerRest)}</span>
        </p>
        {playback.finished && <LoopReplayButton onClick={playback.replay} className="shrink-0" />}
      </div>

    </div>
  );
}

export default function TimelineFeatureDeck() {
  const { t } = useLang();

  const heading = SERVICES.heading;

  return (
    <section id="services" className="w-full py-16 sm:py-24 lg:py-24 bg-white border-t border-[#E2E8F0] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 sm:mb-20 lg:mb-24">
          <Reveal y={24}>
            <h2 className="text-h2 lg:text-h2-lg text-ink font-medium text-balance">
              {t(heading.lead)}{' '}
              <span className="bg-gradient-to-r from-[#418AC1] to-[#506DFD] bg-clip-text text-transparent inline-block">{t(heading.accent)}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} y={16}>
            <p className="text-lead text-ink-secondary mt-4 max-w-[62ch] text-pretty">
              {t(SERVICES.sub)}
            </p>
          </Reveal>
        </div>

        {/* ========================================================= */}
        {/* BENTO GRID SHOWCASE (TRANSPARENT GLASSY TEXTURE STAGE)   */}
        {/* ========================================================= */}
        <div className="w-full max-w-[1300px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">

          {/* Main Bento Cell: Standalone Transparent Glassy Motion Stage (Span 8) */}
          <ImageReveal delay={0.1} y={28} className="lg:col-span-8 group flex flex-col">
            <MinimalistMotionStage />
          </ImageReveal>

          {/* Right Side Column: Agents at work + Hours saved chart (Span 4) */}
          <ImageReveal delay={0.25} y={28} className="lg:col-span-4 flex flex-col gap-7 lg:gap-8 justify-between">
            <AgentsAtWorkCard />
            <HoursSavedCard />
          </ImageReveal>

        </div>

      </div>
    </section>
  );
}
