import type { ReactNode } from 'react';

interface GridSectionProps {
  as?: 'section' | 'div' | 'header' | 'footer';
  id?: string;
  ariaLabel?: string;
  bordered?: boolean;
  className?: string;
  innerClassName?: string;
  children?: ReactNode;
}

export function GridSection({
  as: Tag = 'section',
  id,
  ariaLabel,
  bordered = true,
  className = '',
  innerClassName = '',
  children,
}: GridSectionProps) {
  const borderBottom = bordered ? 'hairline-b' : '';

  return (
    <Tag
      id={id}
      aria-label={ariaLabel}
      className={`w-full bg-canvas ${borderBottom} ${className}`.trim()}
    >
      <div
        className={`max-w-[var(--container-max)] mx-auto border-x border-hairline-soft ${innerClassName}`.trim()}
      >
        {children}
      </div>
    </Tag>
  );
}
