import { DayPicker } from 'react-day-picker';
import { cn } from '../../lib/utils';

export function Calendar({ className, classNames, showOutsideDays = true, ...props }) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-3', className)}
      classNames={{
        months: 'flex flex-col gap-4',
        month: 'space-y-4',
        month_caption: 'relative flex h-8 items-center justify-center',
        caption_label: 'text-sm font-medium text-[#171717]',
        nav: 'flex items-center gap-1',
        button_previous:
          'absolute left-1 inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#E5E5E5] bg-white text-[#171717] hover:bg-[#F5F3F0]',
        button_next:
          'absolute right-1 inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#E5E5E5] bg-white text-[#171717] hover:bg-[#F5F3F0]',
        month_grid: 'w-full border-collapse',
        weekdays: 'flex',
        weekday: 'w-9 rounded-md text-[0.8rem] font-normal text-[#8A8A8A]',
        week: 'mt-1 flex w-full',
        day: 'relative h-9 w-9 p-0 text-center text-sm',
        day_button:
          'inline-flex h-9 w-9 items-center justify-center rounded-md text-sm font-normal hover:bg-[#F5F3F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/30',
        selected: '[&>button]:bg-[#111111] [&>button]:font-semibold [&>button]:text-white [&>button]:hover:bg-[#262626]',
        today: '[&>button]:bg-[#F5F3F0] [&>button]:font-semibold',
        outside: 'text-[#B8B4AF] opacity-60',
        disabled: 'text-[#B8B4AF] opacity-50',
        hidden: 'invisible',
        ...classNames,
      }}
      {...props}
    />
  );
}
