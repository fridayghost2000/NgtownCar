import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

const variants = {
  default: 'bg-[#0D0D0D] text-white hover:bg-[#262626]',
  destructive: 'bg-[#D92D20] text-white hover:bg-[#B42318]',
  outline: 'border border-[#E5E5E5] bg-white text-[#171717] hover:bg-[#F5F3F0]',
  secondary: 'bg-[#F5F3F0] text-[#171717] hover:bg-[#ECE9E3]',
  ghost: 'text-[#171717] hover:bg-[#F5F3F0]',
  link: 'text-[#171717] underline-offset-4 hover:underline',
};

const sizes = {
  default: 'h-10 px-4 py-2',
  sm: 'h-8 rounded-md px-3 text-xs',
  lg: 'h-11 rounded-md px-6',
  icon: 'h-10 w-10',
};

export const Button = forwardRef(
  (
    {
      className,
      variant = 'default',
      size = 'default',
      type = 'button',
      ...props
    },
    ref
  ) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        'inline-flex shrink-0 items-center justify-center whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/30 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
);
Button.displayName = 'Button';
