import waveDividerImg from '../assets/cloud-wave-divider.png';
import { FoilSweep } from './FoilSweep';

interface WaveDividerProps {
  className?: string;
}

export function WaveDivider({ className = '' }: WaveDividerProps) {
  return (
    <FoilSweep
      className={`h-3 w-2/3 mx-auto overflow-hidden flex items-center justify-center rounded-full ${className}`.trim()}
    >
      <img
        src={waveDividerImg}
        alt=""
        aria-hidden="true"
        width={430}
        height={24}
        className="h-3 w-full object-cover select-none pointer-events-none mix-blend-multiply opacity-85"
      />
    </FoilSweep>
  );
}
