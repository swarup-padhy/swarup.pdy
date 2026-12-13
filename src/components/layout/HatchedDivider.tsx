interface HatchedDividerProps {
  label?: string;
  /** `sm` = 32px minor break inside a group, `lg` = 48px/64px chapter break */
  size?: 'sm' | 'lg';
}

export function HatchedDivider({ label, size = 'sm' }: HatchedDividerProps) {
  const height = size === 'lg' ? 'h-12 md:h-16' : 'h-8';

  return (
    <div
      className="w-full bg-canvas hairline-b"
      aria-hidden={label ? undefined : true}
    >
      <div
        className={`max-w-[var(--container-max)] mx-auto ${height} border-x border-hairline-soft bg-surface blueprint-hatch ${
          label ? 'flex items-center justify-end px-3' : ''
        }`.trim()}
      >
        {label && (
          <span className="type-mono-sm text-ink-subtle bg-canvas px-1.5 border border-hairline-soft tabular-nums">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
