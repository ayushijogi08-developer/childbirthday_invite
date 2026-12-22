import type { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  ariaLabel: string;
  bgImage?: string;
  topBlendColor?: string;
  bottomBlendColor?: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}

export function Section({
  id,
  ariaLabel,
  bgImage,
  topBlendColor = '#CFE8F7',
  bottomBlendColor = '#CFE8F7',
  children,
  className = '',
  contentClassName = '',
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`relative min-h-[100svh] w-full flex flex-col overflow-hidden bg-sky ${className}`.trim()}
    >
      {bgImage && (
        <img
          src={bgImage}
          alt=""
          aria-hidden="true"
          width={430}
          height={932}
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
        />
      )}

      {/* 120px top & bottom opacity-only gradient overlays to remove hard seams */}
      <div
        aria-hidden="true"
        style={{
          background: `linear-gradient(to bottom, ${topBlendColor}, transparent)`,
        }}
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-[120px]"
      />
      <div
        aria-hidden="true"
        style={{
          background: `linear-gradient(to top, ${bottomBlendColor}, transparent)`,
        }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[120px]"
      />

      <div
        className={`relative z-10 flex flex-1 w-full flex-col bg-white/30 px-5 py-6 ${contentClassName}`.trim()}
      >
        {children}
      </div>
    </section>
  );
}
