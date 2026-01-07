import { clsx } from 'clsx';
import { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export const Input: React.FC<InputProps> = ({ className, ...props }) => {
  return (
    <input
      className={clsx(
        'px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary',
        className
      )}
      {...props}
    />
  );
};
