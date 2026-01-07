import { clsx } from 'clsx';
import { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  className,
  ...props
}) => {
  return (
    <button
      className={clsx(
        'px-4 py-2 font-semibold rounded',
        variant === 'primary' ? 'bg-primary text-accent' : 'bg-secondary text-foreground',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
