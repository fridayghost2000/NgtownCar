import { ArrowUpRightIcon, HeartIcon } from './Icons';
import { Button } from './ui/button';
import { Card } from './ui/card';

export default function VehicleCard({
  vehicle,
  displayName = vehicle.name,
  displayRate,
  isFavorite,
  onToggleFavorite,
  onSelect,
  onQuickBook,
}) {
  return (
    <Card as="article" className="rounded-3xl border border-black/[0.06] p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      {/* Image Well */}
      <div
        onClick={() => onSelect(vehicle)}
        className="relative h-44 w-full cursor-pointer overflow-hidden rounded-2xl bg-[#F5F3F0] @2xl:h-64"
      >
        <img
          src={vehicle.image}
          alt={displayName}
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />

        {/* Top-right favorite button */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(vehicle.id);
          }}
          aria-label={`Save ${displayName}`}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.06] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-transform duration-150 active:scale-[0.97] ${
            isFavorite ? 'text-[#F04438]' : 'text-[#6E6E6E]'
          }`}
        >
          <HeartIcon filled={isFavorite} className="h-4 w-4" />
        </Button>
      </div>

      {/* Card Footer */}
      <div className="mt-3 flex items-center justify-between gap-3 px-0.5">
        <div
          onClick={() => onSelect(vehicle)}
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-3"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F3F0] text-[11px] font-semibold text-[#111111]">
            {vehicle.category.slice(0, 3).toUpperCase()}
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-[15px] font-semibold text-[#111111]">
              {displayName}
            </h3>
            <p className="text-[12px] text-[#6E6E6E] tabular-nums">
              {displayRate || (
                <>
                  <span className="font-semibold text-[#111111]">
                    {vehicle.startingFrom}
                  </span>{' '}
                  · {vehicle.rateLabel}
                </>
              )}
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="default"
          size="icon"
          onClick={() => onQuickBook(vehicle)}
          aria-label={`Book ${displayName}`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0D0D0D] text-white transition-transform duration-150 active:scale-[0.97]"
        >
          <ArrowUpRightIcon className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}
