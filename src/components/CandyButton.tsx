import type { AnchorHTMLAttributes, ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { triggerHaptic } from '../utils/haptics';

export type CandyVariant = 'butter' | 'peach' | 'mint' | 'sky';

const VARIANT_CLASSES: Record<CandyVariant, string> = {
  butter:
    'bg-butter shadow-[0_4px_0_0_#DEC376] active:shadow-[0_1px_0_0_#DEC376]',
  peach:
    'bg-peach shadow-[0_4px_0_0_#E3A38B] active:shadow-[0_1px_0_0_#E3A38B]',
  mint:
    'bg-mint shadow-[0_4px_0_0_#95C5AB] active:shadow-[0_1px_0_0_#95C5AB]',
  sky:
    'bg-sky shadow-[0_4px_0_0_#A1C6DE] active:shadow-[0_1px_0_0_#A1C6DE]',
};

interface BaseProps {
  variant?: CandyVariant;
  children: ReactNode;
  className?: string;
}

type ButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

type AnchorProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

export type CandyButtonProps = ButtonProps | AnchorProps;

export function CandyButton({
  variant = 'peach',
  children,
  className = '',
  ...props
}: CandyButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  const motionClasses = prefersReducedMotion
    ? ''
    : 'transition-transform duration-100 active:translate-y-[3px]';

  const baseClasses = [
    'inline-flex items-center justify-center gap-2',
    'min-h-[52px] px-6 py-3 rounded-[28px]',
    'font-display text-[18px] font-semibold text-navy',
    'select-none cursor-pointer',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2',
    VARIANT_CLASSES[variant],
    motionClasses,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if ('href' in props && props.href !== undefined) {
    const { href, onClick, ...anchorProps } = props;
    const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>) => {
      triggerHaptic(10);
      onClick?.(event);
    };
    return (
      <a href={href} onClick={handleAnchorClick} className={baseClasses} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { onClick, ...buttonProps } = props as Omit<ButtonProps, keyof BaseProps>;
  const handleButtonClick = (event: MouseEvent<HTMLButtonElement>) => {
    triggerHaptic(10);
    onClick?.(event);
  };
  return (
    <button type="button" onClick={handleButtonClick} className={baseClasses} {...buttonProps}>
      {children}
    </button>
  );
}
