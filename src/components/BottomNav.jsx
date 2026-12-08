import { CalendarIcon, CarIcon, ServicesGridIcon, UserIcon } from './Icons';
import { Button } from './ui/button';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', Icon: CarIcon },
  { id: 'services', label: 'Services', Icon: ServicesGridIcon },
  { id: 'bookings', label: 'Bookings', Icon: CalendarIcon },
  { id: 'profile', label: 'Profile', Icon: UserIcon },
];

export default function BottomNav({ activeTab, onSelectTab, bookingCount = 0 }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-4 z-30 flex justify-center px-4 @2xl:bottom-0 @2xl:px-0">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto flex items-center gap-2 rounded-full bg-[#0D0D0D] px-2.5 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.28)] @2xl:w-full @2xl:justify-around @2xl:gap-0 @2xl:rounded-none @2xl:border-t @2xl:border-[#E8E4DD] @2xl:bg-white @2xl:px-6 @2xl:py-2 @2xl:shadow-[0_-4px_20px_rgba(0,0,0,0.05)]"
      >
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <Button
              key={id}
              type="button"
              variant="ghost"
              size="icon"
              aria-label={label}
              title={label}
              onClick={() => onSelectTab(id)}
              className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-150 @2xl:h-auto @2xl:w-auto @2xl:flex-col @2xl:gap-1 @2xl:rounded-xl @2xl:px-4 @2xl:py-1.5 ${
                isActive
                  ? 'bg-[#2B2B2B] text-white @2xl:bg-transparent @2xl:text-[#0D0D0D]'
                  : 'text-[#8A8A8A] hover:text-white @2xl:text-[#77716D] @2xl:hover:text-[#111111]'
              } hover:bg-transparent`}
            >
              <Icon className="h-[19px] w-[19px]" />
              <span className="hidden text-[11px] font-semibold leading-none @2xl:block">
                {label}
              </span>
              {id === 'bookings' && bookingCount > 0 && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#F04438] ring-2 ring-[#0D0D0D] @2xl:right-2.5 @2xl:top-1 @2xl:ring-white" />
              )}
            </Button>
          );
        })}
      </nav>
    </div>
  );
}
