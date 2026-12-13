import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'icon' | 'ghost';
type IconSize = 'sm' | 'md';

interface BaseProps {
  variant?: ButtonVariant;
  size?: IconSize;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

function buildClasses(variant: ButtonVariant, size: IconSize, extra = ''): string {
  const base =
    'inline-flex items-center justify-center rounded-xs cursor-pointer transition-colors duration-[var(--duration-fast)] ease-standard';

  if (variant === 'primary') {
    return `${base} px-4 py-2 bg-ink-primary text-ink-inverse hover:bg-action-hover type-body font-medium ${extra}`.trim();
  }

  const iconDimension = size === 'md' ? 'w-9 h-9' : 'w-8 h-8';

  if (variant === 'ghost') {
    return `${base} ${iconDimension} bg-transparent text-ink-muted hover:text-ink-primary hover:bg-surface-hover ${extra}`.trim();
  }

  return `${base} ${iconDimension} border border-hairline bg-canvas text-ink-secondary hover:bg-surface-hover hover:border-ink-primary ${extra}`.trim();
}

export function Button({
  variant = 'primary',
  size = 'sm',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const classes = buildClasses(variant, size, className);

  if ('href' in rest && rest.href !== undefined) {
    return (
      <a className={classes} {...rest}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonProps.type ?? 'button'}
      className={classes}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
