import type { ReactNode } from 'react';
import foilStar from '../assets/ornaments/foil-star.png';
import goldRibbon from '../assets/ornaments/gold-ribbon.png';
import paperGrain from '../assets/ornaments/paper-grain.webp';

export type CardTabColor = 'peach' | 'mint' | 'butter' | 'sky';

const TAB_CLASSES: Record<CardTabColor, string> = {
  peach: 'bg-peach',
  mint: 'bg-mint',
  butter: 'bg-butter',
  sky: 'bg-sky',
};

interface CloudCardProps {
  children: ReactNode;
  className?: string;
  ribbon?: boolean;
  leftTab?: CardTabColor;
}

export function CloudCard({
  children,
  className = '',
  ribbon = false,
  leftTab,
}: CloudCardProps) {
  return (
    <div className={`relative w-full ${ribbon ? 'pt-7' : ''}`}>
      {/* Outer 6px white ring with soft low shadow */}
      <div className="relative w-full rounded-[34px] bg-white p-[6px] shadow-[0_8px_24px_rgba(51,70,107,0.08)]">
        {/* Inner #FFFDF8 card with 28px radius and 2px butter (#FFE9A8/70) border */}
        <div
          className={`relative w-full overflow-hidden rounded-[28px] border-2 border-butter/70 bg-[#FFFDF8] p-6 text-[18px] text-navy ${
            leftTab ? 'pl-7' : ''
          }`}
        >
          {/* Optional colored left tab */}
          {leftTab && (
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-4 left-0 w-2 rounded-r-full ${TAB_CLASSES[leftTab]}`}
            />
          )}

          {/* Subtle static paper-grain overlay at 6% opacity */}
          <div
            aria-hidden="true"
            style={{
              backgroundImage: `url(${paperGrain})`,
              backgroundRepeat: 'repeat',
              backgroundSize: '200px 200px',
            }}
            className="pointer-events-none absolute inset-0 rounded-[26px] opacity-[0.06]"
          />

          <div className={`relative z-10 ${className}`.trim()}>{children}</div>
        </div>

        {/* Static gold-foil stars at top-left and top-right corners (off text area) */}
        <img
          src={foilStar}
          alt=""
          aria-hidden="true"
          width={24}
          height={24}
          className="pointer-events-none absolute -top-2.5 left-3 z-20 h-6 w-6 select-none"
        />
        <img
          src={foilStar}
          alt=""
          aria-hidden="true"
          width={24}
          height={24}
          className="pointer-events-none absolute -top-2.5 right-3 z-20 h-6 w-6 select-none"
        />

        {/* Optional centered gold ribbon overlapping top edge by half its height */}
        {ribbon && (
          <img
            src={goldRibbon}
            alt=""
            aria-hidden="true"
            width={56}
            height={56}
            className="pointer-events-none absolute -top-7 left-1/2 z-20 h-14 w-14 -translate-x-1/2 select-none object-contain drop-shadow-sm"
          />
        )}
      </div>
    </div>
  );
}
