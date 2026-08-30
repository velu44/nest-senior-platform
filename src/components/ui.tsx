import type { ReactNode, CSSProperties } from 'react';
import { cn } from '@/utils/cn';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: string;
  children?: ReactNode;
}

export function PageHeader({ title, subtitle, icon, children }: PageHeaderProps) {
  return (
    <div className="mb-6 sm:mb-8 animate-fade-up">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-start gap-3 min-w-0">
          {icon && (
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-terracotta-400 to-saffron-300 flex items-center justify-center shrink-0 shadow-warm">
              <span className="text-white text-xl">{icon}</span>
            </div>
          )}
          <div className="min-w-0">
            <h1 className="nest-title text-3xl sm:text-4xl text-charcoal-300">{title}</h1>
            {subtitle && <p className="text-charcoal-100 mt-1.5 text-lg">{subtitle}</p>}
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
}

export function Card({ children, className, onClick, hover }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'hc-card rounded-3xl bg-ivory-50 shadow-card border border-ivory-300/60 p-5 sm:p-6 transition-all',
        hover && 'hover:shadow-lift hover:-translate-y-0.5 cursor-pointer',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
}

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'olive' | 'saffron';
  size?: 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  fullWidth?: boolean;
}

export function Button({ children, onClick, variant = 'primary', size = 'lg', className, disabled, fullWidth }: ButtonProps) {
  const variants = {
    primary: 'bg-terracotta-400 text-white hover:bg-terracotta-500 shadow-warm',
    secondary: 'bg-ivory-200 text-charcoal-300 hover:bg-ivory-300',
    ghost: 'bg-transparent text-charcoal-200 hover:bg-ivory-200',
    olive: 'bg-olive-300 text-white hover:bg-olive-400 shadow-soft',
    saffron: 'bg-saffron-300 text-charcoal-300 hover:bg-saffron-400 shadow-soft',
  };
  const sizes = {
    md: 'px-4 py-2.5 text-base rounded-xl',
    lg: 'px-6 py-4 text-lg rounded-2xl',
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'tap focus-ring font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className
      )}
    >
      {children}
    </button>
  );
}
