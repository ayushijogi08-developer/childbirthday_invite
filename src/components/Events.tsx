import { motion } from 'framer-motion';
import {
  Cake,
  CalendarPlus,
  Clock,
  MapPin,
  MessageCircle,
  Shirt,
} from 'lucide-react';
import { INVITE } from '../data/invite';
import { useLang } from '../context/LangContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Section } from './Section';
import { CloudCard } from './CloudCard';
import { CandyButton } from './CandyButton';
import { FoilSweep } from './FoilSweep';
import { downloadCalendarFile } from '../utils/calendar';
import foilStar from '../assets/ornaments/foil-star.png';
import bgEvents from '../assets/bg-papercut-clouds.jpg';
import balloonPeach from '../assets/balloon-peach.png';

export default function Events() {
  const { t } = useLang();
  const prefersReducedMotion = useReducedMotion();

  const whatsappUrl = `https://wa.me/${INVITE.rsvp.whatsappNumber}?text=${encodeURIComponent(
    t(INVITE.rsvp.prefilledMessage)
  )}`;

  const handleAddToCalendar = () => {
    downloadCalendarFile({
      title: t(INVITE.calendar.title),
      description: t(INVITE.calendar.description),
      location: t(INVITE.calendar.location),
      startISO: INVITE.calendar.startISO,
      endISO: INVITE.calendar.endISO,
    });
  };

  const stops = [
    {
      id: 'venue',
      align: 'left' as const,
      tabColor: 'peach' as const,
      icon: MapPin,
      heading: t(INVITE.eventsSectionLabels.venueHeading),
      body: `${t(INVITE.venue)}, ${t(INVITE.city)}`,
      action: (
        <CandyButton
          variant="sky"
          href={INVITE.mapUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-2 w-full"
        >
          <MapPin className="h-5 w-5" aria-hidden="true" />
          <span>{t(INVITE.eventsSectionLabels.mapButton)}</span>
        </CandyButton>
      ),
    },
    {
      id: 'time',
      align: 'right' as const,
      tabColor: 'mint' as const,
      icon: Clock,
      heading: t(INVITE.eventsSectionLabels.timeHeading),
      body: t(INVITE.timeDisplay),
      action: null,
    },
    {
      id: 'fun',
      align: 'left' as const,
      tabColor: 'butter' as const,
      icon: Cake,
      heading: t(INVITE.eventsSectionLabels.funHeading),
      body: t(INVITE.eventsSectionLabels.funDescription),
      action: null,
    },
    {
      id: 'dress-code',
      align: 'right' as const,
      tabColor: 'sky' as const,
      icon: Shirt,
      heading: t(INVITE.eventsSectionLabels.dressCodeHeading),
      body: t(INVITE.dressCode.description),
      action: null,
    },
  ];

  return (
    <Section
      id="events"
      ariaLabel="The Party Plan"
      bgImage={bgEvents}
      topBlendColor="#EBF5FC"
      bottomBlendColor="#F7D9C8"
      contentClassName="gap-6 justify-center"
    >
      <div className="flex items-center justify-center gap-2">
        <FoilSweep className="inline-flex rounded-full foil-bg p-1">
          <img
            src={foilStar}
            alt=""
            aria-hidden="true"
            width={20}
            height={20}
            className="h-5 w-5 select-none mix-blend-multiply"
          />
        </FoilSweep>
        <h2 className="text-center font-display text-[32px] sm:text-[36px] font-bold leading-tight text-navy">
          {t(INVITE.eventsTitle)}
        </h2>
      </div>

      {/* Vertical wavy path + 4 alternating stops */}
      <div className="relative flex flex-col gap-5 py-2">
        {/* Dashed wavy SVG path */}
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.8, ease: 'easeOut' }
          }
          style={{ transformOrigin: 'top' }}
          className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-24"
        >
          <svg
            viewBox="0 0 100 600"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              d="M50 0 C 90 90, 10 170, 50 250 C 90 330, 10 420, 50 510 C 75 560, 50 585, 50 600"
              fill="none"
              stroke="#C88A5B"
              strokeOpacity="0.6"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
              strokeDasharray="8 8"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        {/* Tiny traveling balloon (one-time transform tween) */}
        {!prefersReducedMotion && (
          <motion.img
            src={balloonPeach}
            alt=""
            aria-hidden="true"
            width={28}
            height={37}
            initial={{ y: 0, x: -16, opacity: 0 }}
            whileInView={{
              y: [0, 140, 290, 440],
              x: [-16, 18, -16, 14],
              opacity: [0, 1, 1, 0],
            }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 z-20 h-auto w-7 select-none"
          />
        )}

        {stops.map((stop, index) => {
          const Icon = stop.icon;
          const alignClass =
            stop.align === 'left' ? 'self-start' : 'self-end';

          return (
            <motion.div
              key={stop.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.45,
                      ease: 'easeOut',
                      delay: 0.25 + index * 0.2,
                    }
              }
              className={`relative z-10 w-[86%] ${alignClass}`}
            >
              <CloudCard leftTab={stop.tabColor} className="space-y-2">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full foil-bg p-[3px] shadow-sm">
                    <span className="flex h-full w-full items-center justify-center rounded-full bg-mint text-navy">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                  </span>
                  <h3 className="font-display text-[22px] font-bold leading-snug text-navy">
                    {stop.heading}
                  </h3>
                </div>
                <p className="text-[18px] leading-relaxed text-navy/90">
                  {stop.body}
                </p>
                {stop.action}
              </CloudCard>
            </motion.div>
          );
        })}
      </div>

      {/* Calendar + WhatsApp RSVP actions */}
      <div className="flex flex-col gap-3 pt-2">
        <CandyButton
          variant="butter"
          onClick={handleAddToCalendar}
          className="w-full"
        >
          <CalendarPlus className="h-5 w-5" aria-hidden="true" />
          <span>{t(INVITE.eventsSectionLabels.addToCalendar)}</span>
        </CandyButton>

        <CandyButton
          variant="mint"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="w-full"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span>{t(INVITE.eventsSectionLabels.rsvpWhatsApp)}</span>
        </CandyButton>
      </div>
    </Section>
  );
}
