import { Link } from 'react-router-dom';

const SIZE_CLASSES = {
  sm: 'text-xs sm:text-sm py-2 pl-4',
  md: 'text-sm py-2.5 pl-5',
  lg: 'text-sm sm:text-base py-3 pl-6',
};

const VARIANT_CLASSES = {
  apricot: 'bg-apricot text-ink hover:bg-apricot-hover border border-apricot shadow-nudji-soft',
  lime: 'bg-apricot text-ink hover:bg-apricot-hover border border-apricot shadow-nudji-soft',
  terracotta: 'bg-terracotta text-white hover:bg-terracotta-dark border border-terracotta shadow-nudji-soft',
  dark: 'bg-brand-900 text-white hover:bg-brand-800 border border-brand-900 shadow-nudji-soft',
  'outline-white': 'bg-transparent text-white border border-white/45 hover:bg-white/10 hover:border-white',
  'outline-dark': 'bg-transparent text-brand-900 border border-brand-900/30 hover:bg-brand-900 hover:text-white hover:border-brand-900',
  white: 'bg-white text-brand-900 hover:bg-cream border border-white shadow-nudji-soft',
};

const CIRCLE_CLASSES = {
  apricot: 'bg-brand-900 text-apricot',
  lime: 'bg-brand-900 text-apricot',
  terracotta: 'bg-white text-terracotta',
  dark: 'bg-apricot text-ink',
  'outline-white': 'bg-white/15 text-white group-hover:bg-white group-hover:text-brand-900',
  'outline-dark': 'bg-brand-900/10 text-brand-900 group-hover:bg-apricot group-hover:text-ink',
  white: 'bg-terracotta text-white',
};

const CIRCLE_SIZE = {
  sm: 'w-6 h-6',
  md: 'w-7 h-7',
  lg: 'w-9 h-9',
};

export function Button({
  to,
  href,
  variant = 'apricot',
  size = 'md',
  external = false,
  arrow = true,
  type = 'button',
  className = '',
  children,
  ...props
}) {
  const padRight = arrow
    ? size === 'sm'
      ? 'pr-2 gap-2.5'
      : size === 'lg'
        ? 'pr-2.5 gap-3.5'
        : 'pr-2 gap-3'
    : size === 'sm'
      ? 'pr-4'
      : size === 'lg'
        ? 'pr-6'
        : 'pr-5';

  const base = `group inline-flex items-center justify-center rounded-full font-semibold tracking-tight whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900 ${
    SIZE_CLASSES[size] || SIZE_CLASSES.md
  } ${padRight} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.apricot} ${className}`;

  const arrowEl = arrow ? (
    <span
      className={`inline-flex items-center justify-center rounded-full transition-colors duration-200 ${
        CIRCLE_SIZE[size] || CIRCLE_SIZE.md
      } ${CIRCLE_CLASSES[variant] || CIRCLE_CLASSES.apricot}`}
      aria-hidden="true"
    >
      <svg
        className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3.5 8h9" />
        <path d="M8.5 4l4 4-4 4" />
      </svg>
    </span>
  ) : null;

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={base}
        {...props}
      >
        <span>{children}</span>
        {arrowEl}
      </a>
    );
  }

  if (to) {
    return (
      <Link to={to} className={base} {...props}>
        <span>{children}</span>
        {arrowEl}
      </Link>
    );
  }

  return (
    <button type={type} className={base} {...props}>
      <span>{children}</span>
      {arrowEl}
    </button>
  );
}
