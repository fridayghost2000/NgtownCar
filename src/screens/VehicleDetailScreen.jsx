import { useState } from 'react';
import { DetailHeader } from '../components/Header';
import {
  ArrowUpRightIcon,
  ClockIcon,
  ShieldCheckIcon,
  StarIcon,
  UsersIcon,
} from '../components/Icons';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export default function VehicleDetailScreen({
  vehicle,
  isFavorite,
  onToggleFavorite,
  onBack,
  onBookVehicle,
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const images = vehicle.gallery?.length ? vehicle.gallery : [vehicle.image];

  return (
    <div className="flex h-full flex-col bg-[#F5F3EF]">
      <DetailHeader
        title="Vehicle details"
        onBack={onBack}
        isFavorite={isFavorite}
        onToggleFavorite={() => onToggleFavorite(vehicle.id)}
      />

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-28">
        {/* Hero Card */}
        <Card className="rounded-3xl border border-black/[0.06] p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-[#F5F3F0] @2xl:h-72">
            <img
              src={images[activeSlide]}
              alt={vehicle.name}
              className="h-full w-full object-cover"
            />

            <span className="absolute left-3 top-3 rounded-full border border-black/[0.06] bg-white/95 px-3 py-1 text-[11px] font-medium text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              {vehicle.collection}
            </span>

            {images.length > 1 && (
              <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
                {images.map((_, idx) => (
                  <Button
                    key={idx}
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`View photo ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      activeSlide === idx ? 'w-5 bg-[#111111]' : 'w-1.5 bg-white/80'
                    } hover:bg-transparent`}
                  />
                ))}
              </div>
            )}
          </div>
        </Card>

        {/* Title & Rating Row */}
        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[22px] font-semibold leading-tight tracking-tight text-[#111111]">
              {vehicle.name}
            </h2>
            <div className="mt-1 flex items-center gap-2 text-[12px] text-[#6E6E6E]">
              <span className="inline-flex items-center gap-1 font-medium text-[#111111]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Available 24/7
              </span>
              <span className="inline-flex items-center gap-0.5 font-semibold text-[#111111]">
                <StarIcon className="h-3.5 w-3.5 text-[#F5A623]" />
                {vehicle.rating}
              </span>
            </div>
          </div>

          <div className="text-right shrink-0 tabular-nums">
            <p className="text-[20px] font-semibold text-[#111111]">{vehicle.startingFrom}</p>
            <p className="text-[11px] text-[#6E6E6E]">{vehicle.rateLabel}</p>
          </div>
        </div>

        <p className="mt-3 text-[13px] leading-relaxed text-[#6E6E6E]">
          {vehicle.description}
        </p>

        {/* 2x2 Spec Grid (Exact Reference 1 Pattern) */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Card className="rounded-[20px] border-0 p-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F3F0] text-[#111111]">
              <UsersIcon className="h-4 w-4" />
            </div>
            <p className="mt-3 text-[11.5px] text-[#6E6E6E]">Passengers</p>
            <p className="mt-0.5 text-[14px] font-semibold text-[#111111]">
              {vehicle.passengers}
            </p>
          </Card>

          <Card className="rounded-[20px] border-0 p-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F3F0] text-[#111111]">
              <ShieldCheckIcon className="h-4 w-4" />
            </div>
            <p className="mt-3 text-[11.5px] text-[#6E6E6E]">Chauffeur</p>
            <p className="mt-0.5 text-[14px] font-semibold text-[#111111]">
              Always Included
            </p>
          </Card>

          <Card className="rounded-[20px] border-0 p-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F3F0] text-[#111111]">
              <ClockIcon className="h-4 w-4" />
            </div>
            <p className="mt-3 text-[11.5px] text-[#6E6E6E]">Availability</p>
            <p className="mt-0.5 text-[14px] font-semibold text-[#111111]">
              24/7 Dispatch
            </p>
          </Card>

          <Card className="rounded-[20px] border-0 p-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F3F0] text-[#111111]">
              <StarIcon className="h-4 w-4 text-[#111111]" />
            </div>
            <p className="mt-3 text-[11.5px] text-[#6E6E6E]">Luggage</p>
            <p className="mt-0.5 text-[14px] font-semibold text-[#111111]">
              {vehicle.luggageNote}
            </p>
          </Card>
        </div>

        {/* Included Features */}
        <Card className="mt-4 rounded-[22px] border-0 p-4 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
          <p className="text-[12px] font-semibold text-[#111111]">
            Onboard Amenities
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {vehicle.features.map((feat) => (
              <span
                key={feat}
                className="rounded-full bg-[#F5F3F0] px-3 py-1 text-[11.5px] font-medium text-[#111111]"
              >
                {feat}
              </span>
            ))}
          </div>
        </Card>
      </div>

      {/* Bottom Sticky CTA (Reference 1 Style) */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#F5F3EF] via-[#F5F3EF] to-transparent px-5 pb-5 pt-4">
        <Button
          type="button"
          variant="default"
          onClick={() => onBookVehicle(vehicle)}
          className="flex h-14 w-full items-center justify-between rounded-full bg-[#0D0D0D] pl-6 pr-2 text-white shadow-[0_12px_28px_rgba(0,0,0,0.22)] transition-transform active:scale-[0.98]"
        >
          <span className="text-[14.5px] font-semibold">Select &amp; Book Vehicle</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#262626] text-white">
            <ArrowUpRightIcon className="h-4 w-4" />
          </span>
        </Button>
      </div>
    </div>
  );
}
