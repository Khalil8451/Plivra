import plivraMark from '@/assets/plivra-logo.png';
import { cn } from '@/lib/utils';
import type { JSX } from 'react';

/** Plivra’s folded page, shared by both themes. */
export function PlivraLogo({ className }: { className?: string }): JSX.Element {
  return (
    <img
      src={plivraMark.src}
      width={plivraMark.width}
      height={plivraMark.height}
      alt="Plivra"
      className={cn('size-7 object-contain', className)}
      draggable={false}
    />
  );
}
