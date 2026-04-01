import React from 'react';
import { cn } from '@/lib/cn';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, type, ...props }, ref) => (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      <input
        type={type}
        className={cn(
          'w-full px-4 py-2 border border-gray-300 rounded-lg text-base',
          'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
          'placeholder-gray-400 transition-colors',
          error && 'border-danger focus:ring-danger',
          className
        )}
        ref={ref}
        {...props}
      />
      {error && <p className="text-sm text-danger mt-1">{error}</p>}
    </div>
  )
);
Input.displayName = 'Input';

export { Input };
export type { InputProps };
