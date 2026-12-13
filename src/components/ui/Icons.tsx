import type { ReactNode } from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

function FeatherSvg({
  size,
  className = '',
  children,
}: {
  size: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`.trim()}
    >
      {children}
    </svg>
  );
}

export function PixelMonogram({ className = '' }: { className?: string }) {
  return (
    <svg
      width="36"
      height="21"
      viewBox="0 0 12 7"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`shrink-0 ${className}`.trim()}
    >
      {/* Pixel S */}
      <rect x="1" y="0" width="4" height="1" fill="currentColor" />
      <rect x="0" y="1" width="1" height="2" fill="currentColor" />
      <rect x="1" y="3" width="3" height="1" fill="currentColor" />
      <rect x="4" y="4" width="1" height="2" fill="currentColor" />
      <rect x="0" y="6" width="4" height="1" fill="currentColor" />
      {/* Pixel P */}
      <rect x="7" y="0" width="1" height="7" fill="currentColor" />
      <rect x="8" y="0" width="3" height="1" fill="currentColor" />
      <rect x="11" y="1" width="1" height="2" fill="currentColor" />
      <rect x="8" y="3" width="3" height="1" fill="currentColor" />
    </svg>
  );
}

export function SunIcon({ size = 18, className }: IconProps) {
  return (
    <FeatherSvg size={size} className={className}>
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </FeatherSvg>
  );
}

export function MoonIcon({ size = 18, className }: IconProps) {
  return (
    <FeatherSvg size={size} className={className}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </FeatherSvg>
  );
}

export function TerminalIcon({ size = 18, className }: IconProps) {
  return (
    <FeatherSvg size={size} className={className}>
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </FeatherSvg>
  );
}

export function MapPinIcon({ size = 18, className }: IconProps) {
  return (
    <FeatherSvg size={size} className={className}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </FeatherSvg>
  );
}

export function MailIcon({ size = 18, className }: IconProps) {
  return (
    <FeatherSvg size={size} className={className}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </FeatherSvg>
  );
}

export function CopyIcon({ size = 16, className }: IconProps) {
  return (
    <FeatherSvg size={size} className={className}>
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </FeatherSvg>
  );
}

export function CheckIcon({ size = 16, className }: IconProps) {
  return (
    <FeatherSvg size={size} className={className}>
      <polyline points="20 6 9 17 4 12" />
    </FeatherSvg>
  );
}

export function DownloadIcon({ size = 16, className }: IconProps) {
  return (
    <FeatherSvg size={size} className={className}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </FeatherSvg>
  );
}

export function UnfoldMoreIcon({ size = 18, className }: IconProps) {
  return (
    <FeatherSvg size={size} className={className}>
      <polyline points="6 9 12 15 18 9" />
    </FeatherSvg>
  );
}

export function ArrowOutwardIcon({ size = 16, className }: IconProps) {
  return (
    <FeatherSvg size={size} className={className}>
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </FeatherSvg>
  );
}

export function ArrowUpIcon({ size = 18, className }: IconProps) {
  return (
    <FeatherSvg size={size} className={className}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="16 12 12 8 8 12" />
      <line x1="12" y1="16" x2="12" y2="8" />
    </FeatherSvg>
  );
}

export function GitHubIcon({ size = 16, className }: IconProps) {
  return (
    <FeatherSvg size={size} className={className}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </FeatherSvg>
  );
}
