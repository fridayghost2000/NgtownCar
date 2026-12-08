import { ClockIcon } from '../Icons';
import { Button } from './button';
import { Popover, PopoverContent, PopoverTrigger } from './popover';

const HOURS = Array.from({ length: 12 }, (_, index) => index + 1);
const MINUTES = Array.from({ length: 60 }, (_, index) => index);
const PERIODS = ['AM', 'PM'];

function formatTime(value) {
  const [hourPart = '10', minutePart = '00'] = (value || '10:00').split(':');
  const hour = Number(hourPart);
  if (!Number.isFinite(hour)) return '10:00 AM';
  return `${hour % 12 || 12}:${minutePart.padStart(2, '0')} ${hour >= 12 ? 'PM' : 'AM'}`;
}

export function TimePicker({ value, onChange, className }) {
  const [hourPart = '10', minutePart = '00'] = (value || '10:00').split(':');
  const hour24 = Number(hourPart) || 0;
  const hour = hour24 % 12 || 12;
  const minute = Number(minutePart) || 0;
  const period = hour24 >= 12 ? 'PM' : 'AM';

  const updateTime = (nextHour = hour, nextMinute = minute, nextPeriod = period) => {
    const hour24Value =
      nextPeriod === 'PM' ? (nextHour % 12) + 12 : nextHour % 12;
    onChange(
      `${String(hour24Value).padStart(2, '0')}:${String(nextMinute).padStart(2, '0')}`
    );
  };

  const renderColumn = (label, values, selected, onSelect, format = String) => (
    <div
      role="group"
      aria-label={label}
      className="max-h-44 flex-1 space-y-1 overflow-y-auto p-1 no-scrollbar"
    >
      {values.map((item) => {
        const active = item === selected;
        return (
          <Button
            key={item}
            type="button"
            variant="ghost"
            aria-pressed={active}
            onClick={() => onSelect(item)}
            className={`h-8 w-full rounded-md px-0 text-xs font-medium ${
              active
                ? 'bg-[#0D0D0D] text-white'
                : 'text-[#171717] hover:bg-[#F5F3F0]'
            }`}
          >
            {format(item)}
          </Button>
        );
      })}
    </div>
  );

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          aria-label={`Pickup time: ${formatTime(value)}`}
          className={`h-9 w-full justify-start gap-2 rounded-2xl border-0 bg-[#F5F3F0] px-3 py-2 text-[12px] font-medium shadow-none hover:bg-[#ECE9E3] ${className || ''}`}
        >
          <ClockIcon className="h-3.5 w-3.5 shrink-0 text-[#6E6E6E]" />
          <span>{formatTime(value)}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-60 p-2">
        <div className="grid grid-cols-3 gap-1">
          {renderColumn('Hour', HOURS, hour, (next) => updateTime(next))}
          {renderColumn('Minute', MINUTES, minute, (next) =>
            updateTime(hour, next)
          , (item) => String(item).padStart(2, '0'))}
          {renderColumn('AM or PM', PERIODS, period, (next) =>
            updateTime(hour, minute, next)
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
