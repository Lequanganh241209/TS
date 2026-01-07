import { clsx } from 'clsx';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className }) => {
  return (
    <div className={clsx('p-4 bg-foreground shadow-lg rounded-lg', className)}>
      {children}
    </div>
  );
};
