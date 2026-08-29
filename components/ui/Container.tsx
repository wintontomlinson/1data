import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ContainerProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** `narrow` is for long-form reading widths (docs, FAQ, legal copy). */
  width?: 'default' | 'narrow' | 'wide';
};

const widths = {
  narrow: 'max-w-3xl',
  default: 'max-w-container',
  wide: 'max-w-7xl',
} as const;

export function Container({
  as: Tag = 'div',
  children,
  className,
  width = 'default',
}: ContainerProps) {
  return (
    <Tag className={cn('mx-auto w-full px-4 sm:px-6 lg:px-8', widths[width], className)}>
      {children}
    </Tag>
  );
}
