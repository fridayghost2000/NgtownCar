import { COMPANY_INFO } from '../data/ngtowncarData';
import { Button } from './ui/button';
import { ArrowLeftIcon, BellIcon, HeartIcon } from './Icons';

export function TopHeader({ onOpenNotifications, onOpenProfile, hasUnread = true }) {
  return (
    <header className="flex items-center justify-between px-5 pt-3 pb-2">
      <span className="text-[18px] font-bold tracking-tight text-[#111111]">
        {COMPANY_INFO.name}
      </span>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onOpenNotifications}
          aria-label="24/7 Dispatch Info"
          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111111] shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-transform active:scale-95"
        >
          <BellIcon className="h-[18px] w-[18px]" />
          {hasUnread && (
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[#F04438] ring-2 ring-white" />
          )}
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onOpenProfile}
          aria-label="Profile"
          className="h-10 w-10 overflow-hidden rounded-full bg-[#F0D2BE] shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition-transform active:scale-95"
        >
          <svg
            viewBox="0 0 40 40"
            className="h-full w-full"
            aria-hidden="true"
          >
            <rect width="40" height="40" rx="20" fill="#F0D2BE" />
            <path d="M7 40c1.2-8.1 5.7-12 13-12s11.8 3.9 13 12" fill="#25364A" />
            <path d="M15.5 25h9v8h-9z" fill="#D9A17F" />
            <path
              d="M11.5 17c0-7.1 3.4-11 8.5-11s8.5 3.9 8.5 11v4.5c0 5-3.8 8.5-8.5 8.5s-8.5-3.5-8.5-8.5z"
              fill="#49342E"
            />
            <ellipse cx="20" cy="19" rx="6.6" ry="8.1" fill="#E8B894" />
            <path d="M12.5 17c.7-6.2 3.2-9 7.5-9 4.6 0 7.3 3.4 7.5 8.2-2.6-.7-5-2.8-6.1-4.9-2 2.6-5.3 4.5-8.9 5.7" fill="#49342E" />
            <circle cx="17.5" cy="19" r=".65" fill="#332722" />
            <circle cx="22.5" cy="19" r=".65" fill="#332722" />
            <path d="M18 23c1.2 1 2.8 1 4 0" fill="none" stroke="#9D5E4F" strokeLinecap="round" strokeWidth="1" />
          </svg>
        </Button>
      </div>
    </header>
  );
}

export function DetailHeader({ title, onBack, isFavorite, onToggleFavorite }) {
  return (
    <header className="flex items-center justify-between px-5 pt-3 pb-3">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onBack}
        aria-label="Go back"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111111] shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-transform active:scale-95"
      >
        <ArrowLeftIcon className="h-[18px] w-[18px]" />
      </Button>

      <h1 className="text-[15px] font-semibold text-[#111111]">{title}</h1>

      {onToggleFavorite ? (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onToggleFavorite}
          aria-label="Toggle favorite"
          className={`flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-transform active:scale-95 ${
            isFavorite ? 'text-[#F04438]' : 'text-[#111111]'
          }`}
        >
          <HeartIcon filled={isFavorite} className="h-[18px] w-[18px]" />
        </Button>
      ) : (
        <div className="h-10 w-10" />
      )}
    </header>
  );
}
