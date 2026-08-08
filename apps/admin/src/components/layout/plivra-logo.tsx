import { cn } from '@/lib/utils';
import type { JSX } from 'react';

export function PlivraLogo({ className }: { className?: string }): JSX.Element {
  return (
    <svg viewBox="0 0 128 128" className={cn('size-7', className)} role="img" aria-label="Plivra"><g transform="translate(5)">
  <path fill="#7045FA" fillRule="evenodd" d="M8 3H60C83 3 108 20 108 41C108 62 92 78 71 78H37V100L8 125ZM40 25A9 9 0 0 0 31 34V44A9 9 0 0 0 40 53H72A9 9 0 0 0 81 44V34A9 9 0 0 0 72 25Z"/>
  <path fill="#4216A5" d="M66 9V25H72A9 9 0 0 1 81 34V44Q81 47.5 79 50H107Z"/>
  <path fill="#21E7B5" d="M55 3H71C95 3 112 22 107 50L61 5.5Q58.5 3 55 3Z"/>
</g></svg>

  );
}
