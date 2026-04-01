import React from 'react';
import { cn } from '@/lib/cn';

interface TextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ className, label, error, ...props }, ref) => (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      <textarea
        className={cn(
          'w-full px-4 py-2 border border-gray-300 rounded-lg text-base',
          'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
          'placeholder-gray-400 transition-colors resize-none',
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
TextArea.displayName = 'TextArea';

export { TextArea };
export type { TextAreaProps };
