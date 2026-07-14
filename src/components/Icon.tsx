import { HTMLAttributes } from "react";

type IconProps = HTMLAttributes<HTMLSpanElement> & {
  name: string;
};

const icons: Record<string, JSX.Element> = {
  react: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <circle cx="128" cy="128" r="16" fill="currentColor" />
      <g fill="none" stroke="currentColor" strokeWidth="12">
        <ellipse cx="128" cy="128" rx="88" ry="36" />
        <ellipse cx="128" cy="128" rx="88" ry="36" transform="rotate(60 128 128)" />
        <ellipse cx="128" cy="128" rx="88" ry="36" transform="rotate(120 128 128)" />
      </g>
    </svg>
  ),
  vue: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <path
        d="M48 48h40l40 64 40-64h40L128 208 48 48z"
        fill="currentColor"
      />
      <path
        d="M80 48h32l16 24 16-24h32L128 144 80 48z"
        fill="#66cdaa"
      />
    </svg>
  ),
  angular: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <path d="M128 24 32 64l16 128 80 40 80-40 16-128-96-40z" fill="currentColor" />
      <path d="M128 56 72 176h24l10-24h44l10 24h24L128 56z" fill="#fff" />
    </svg>
  ),
  next: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <circle cx="128" cy="128" r="112" fill="currentColor" />
      <path
        d="M86 86h28l56 84h-28L86 86z"
        fill="#fff"
      />
    </svg>
  ),
  node: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <path
        d="M128 24 32 80v96l96 56 96-56V80L128 24z"
        fill="currentColor"
      />
      <path d="M112 88h32v80h-32z" fill="#1a1a1a" />
    </svg>
  ),
  graphql: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <circle cx="128" cy="128" r="96" fill="none" stroke="currentColor" strokeWidth="16" />
      <path d="M64 88h128M64 168h128M88 64v128M168 64v128" stroke="currentColor" strokeWidth="12" />
    </svg>
  ),
  docker: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <rect x="48" y="112" width="40" height="40" fill="currentColor" />
      <rect x="96" y="112" width="40" height="40" fill="currentColor" />
      <rect x="144" y="112" width="40" height="40" fill="currentColor" />
      <rect x="96" y="64" width="40" height="40" fill="currentColor" />
      <path d="M32 176h152c40 0 56-24 64-56l-32-8c-6 18-18 28-32 28H32v36z" fill="currentColor" />
    </svg>
  ),
  robot: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <rect x="56" y="72" width="144" height="112" rx="16" fill="currentColor" />
      <circle cx="96" cy="128" r="16" fill="#000" />
      <circle cx="160" cy="128" r="16" fill="#000" />
      <path d="M128 40v32" stroke="currentColor" strokeWidth="12" />
    </svg>
  ),
  grid: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <rect x="48" y="48" width="56" height="56" fill="currentColor" />
      <rect x="152" y="48" width="56" height="56" fill="currentColor" />
      <rect x="48" y="152" width="56" height="56" fill="currentColor" />
      <rect x="152" y="152" width="56" height="56" fill="currentColor" />
    </svg>
  ),
  signal: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <path d="M48 176h32V96H48v80zm64 0h32V64h-32v112zm64 0h32V32h-32v144z" fill="currentColor" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <path
        d="M128 24C70 24 24 70 24 128c0 46 30 86 72 100 6 2 8-2 8-6v-22c-30 6-36-12-36-12-6-14-14-18-14-18-12-8 0-8 0-8 12 0 18 12 18 12 12 20 32 14 40 10 2-8 6-14 10-18-24-2-50-12-50-54 0-12 4-22 12-30-2-4-6-16 2-32 0 0 10-4 32 12a112 112 0 0 1 58 0c22-16 32-12 32-12 8 16 4 28 2 32 8 8 12 18 12 30 0 42-26 52-50 54 6 6 10 14 10 28v40c0 4 2 8 8 6 42-14 72-54 72-100 0-58-46-104-104-104z"
        fill="currentColor"
      />
    </svg>
  ),
  git: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <path d="M232 120 136 24a16 16 0 0 0-24 0L24 112a16 16 0 0 0 0 24l96 96a16 16 0 0 0 24 0l88-88a16 16 0 0 0 0-24z" fill="currentColor" />
      <circle cx="96" cy="96" r="16" fill="#000" />
      <circle cx="160" cy="160" r="16" fill="#000" />
      <path d="M96 112v64" stroke="#000" strokeWidth="12" />
    </svg>
  ),
  api: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <rect x="40" y="56" width="176" height="144" rx="16" fill="currentColor" />
      <circle cx="88" cy="128" r="16" fill="#000" />
      <circle cx="128" cy="128" r="16" fill="#000" />
      <circle cx="168" cy="128" r="16" fill="#000" />
    </svg>
  ),
  langgraph: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <circle cx="64" cy="64" r="24" fill="currentColor" />
      <circle cx="192" cy="64" r="24" fill="currentColor" />
      <circle cx="128" cy="192" r="24" fill="currentColor" />
      <path d="M80 80 176 80 128 176 80 80z" fill="none" stroke="currentColor" strokeWidth="12" />
    </svg>
  ),
  typescript: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <rect x="32" y="32" width="192" height="192" fill="currentColor" />
      <path d="M112 96h32v96h-32z" fill="#000" />
      <path d="M80 96h32v24H80z" fill="#000" />
      <path d="M176 112c0-10 8-18 18-18h18v24h-18v16h18v24h-18c-22 0-40-18-40-40z" fill="#000" />
    </svg>
  ),
  rust: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <circle cx="128" cy="128" r="88" fill="currentColor" />
      <circle cx="128" cy="128" r="24" fill="#000" />
      <path d="M128 32v32M128 192v32M32 128h32M192 128h32" stroke="currentColor" strokeWidth="12" />
    </svg>
  ),
  lua: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <circle cx="96" cy="160" r="56" fill="currentColor" />
      <circle cx="176" cy="80" r="28" fill="currentColor" />
    </svg>
  ),
  python: (
    <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
      <path d="M128 32c40 0 64 16 64 48v32H96c-22 0-40 18-40 40v24c0 32 24 48 64 48h32v-32H128c-18 0-32-14-32-32v-16h96c22 0 40-18 40-40V80c0-32-24-48-64-48h-40z" fill="currentColor" />
    </svg>
  )
};

export const Icon = ({ name, className, ...rest }: IconProps) => {
  return (
    <span className={className} {...rest}>
      {icons[name] ?? (
        <svg viewBox="0 0 256 256" role="img" aria-hidden="true">
          <rect x="48" y="48" width="160" height="160" fill="currentColor" />
        </svg>
      )}
    </span>
  );
};
