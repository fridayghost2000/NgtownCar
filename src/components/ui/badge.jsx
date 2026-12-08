import { cn } from '../../lib/utils';

const variants = {
  default: 'border-transparent bg-[#111111] text-white',
  secondary: 'border-transparent bg-[#F5F3F0] text-[#171717]',
  destructive: 'border-transparent bg-[#FEE4E2] text-[#D92D20]',
  outline: 'border-[#E5E5E5] text-[#171717]',
};

export function Badge({ className, variant = 'default', ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
