import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

type ButtonVariant = 'primary' | 'secondary' | 'ivory' | 'ivory-outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
  className?: string;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
    href?: undefined;
  };

type ButtonAsLink = BaseProps & {
  to: string;
  href?: undefined;
};

type ButtonAsAnchor = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: undefined;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-espresso text-ivory border border-espresso hover:bg-espresso/90 hover:border-gold/70 shadow-sm',
  secondary:
    'bg-transparent text-espresso border border-espresso/30 hover:border-espresso hover:bg-espresso/5',
  ivory:
    'bg-ivory text-espresso border border-ivory hover:bg-cream hover:border-cream shadow-sm',
  'ivory-outline':
    'bg-transparent text-ivory border border-ivory/45 hover:border-ivory hover:bg-ivory/10 backdrop-blur-[2px]',
  ghost:
    'bg-transparent text-espresso border border-transparent hover:text-gold px-0',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[11px] tracking-[0.2em]',
  md: 'px-6 py-3 text-xs tracking-[0.2em]',
  lg: 'px-8 py-3.5 text-xs tracking-[0.22em]',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  withArrow = false,
  className = '',
  ...rest
}: ButtonProps) {
  const base = `group inline-flex items-center justify-center gap-2.5 font-sans font-medium uppercase rounded-[2px] transition-all duration-300 ease-out cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1"
          strokeWidth={1.5}
        />
      )}
    </>
  );

  if ('to' in rest && rest.to !== undefined) {
    return (
      <Link to={rest.to} className={base}>
        {inner}
      </Link>
    );
  }

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <a href={href} className={base} {...anchorProps}>
        {inner}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={base} {...buttonProps}>
      {inner}
    </button>
  );
}
