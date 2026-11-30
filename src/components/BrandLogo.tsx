import { Link } from 'react-router-dom';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
}

export function BrandLogo({ variant = 'dark', size = 'md', to = '/' }: BrandLogoProps) {
  const strokeColor = variant === 'light' ? '#F5F1E9' : '#29241F';
  const textColor = variant === 'light' ? 'text-ivory' : 'text-espresso';
  const subColor = variant === 'light' ? 'text-beige/90' : 'text-espresso-muted';

  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 40 : 32;
  const wordmarkSize =
    size === 'sm' ? 'text-base tracking-[0.26em]' : size === 'lg' ? 'text-2xl tracking-[0.3em]' : 'text-lg tracking-[0.28em]';

  const content = (
    <span className="inline-flex items-center gap-3 group">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="transition-transform duration-700 ease-out group-hover:scale-105"
      >
        <circle cx="20" cy="20" r="18.25" stroke="#B49A73" strokeWidth="1" />
        <path
          d="M20 9.5L26.5 28.5M20 9.5L13.5 28.5M15.8 22.8H24.2"
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="6.2" r="1.1" fill="#B49A73" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-serif font-medium uppercase ${wordmarkSize} ${textColor}`}>
          AURELLE
        </span>
        <span className={`mt-0.5 text-[9px] font-sans uppercase tracking-[0.36em] ${subColor}`}>
          Wellness Sanctuary
        </span>
      </span>
    </span>
  );

  if (!to) return content;
  return (
    <Link to={to} aria-label="Aurelle Wellness Home" className="inline-flex items-center focus-visible:outline-gold">
      {content}
    </Link>
  );
}
