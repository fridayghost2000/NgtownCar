import { useState } from 'react';
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  MapPinIcon,
  PhoneIcon,
  SearchIcon,
  SlidersIcon,
} from '../components/Icons';
import { TopHeader } from '../components/Header';
import VehicleCard from '../components/VehicleCard';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  COMPANY_INFO,
  SERVICES,
  VEHICLES,
} from '../data/ngtowncarData';

const FLEET_TABS = ['Daily', 'Weekly', 'Monthly'];
const VEHICLE_TYPES = ['All', 'Sedan', 'SUV', 'Van'];

export default function HomeScreen({
  favorites,
  onToggleFavorite,
  onSelectVehicle,
  onStartBooking,
  onGoServices,
  onOpenProfile,
  onOpenNotifications,
}) {
  const [selectedArea, setSelectedArea] = useState('Seattle, WA');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFleetTab, setActiveFleetTab] = useState('Daily');
  const [vehicleType, setVehicleType] = useState('All');
  const [showFilters, setShowFilters] = useState(true);

  const filteredVehicles = VEHICLES.filter((vehicle) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      vehicle.name.toLowerCase().includes(query) ||
      vehicle.category.toLowerCase().includes(query) ||
      vehicle.description.toLowerCase().includes(query);

    const matchesVehicleType =
      vehicleType === 'All' || vehicle.category === vehicleType;

    return matchesSearch && matchesVehicleType;
  });

  const featuredVehicle = filteredVehicles[0];
  const moreVehicles = filteredVehicles.slice(1);

  const handleQuickBook = (vehicle) => {
    onStartBooking({
      vehicleId: vehicle.id,
      serviceId: 'seattle-airport',
      pickupLocation: 'Sea-Tac Airport (SEA)',
    });
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#F7F4F2] pb-24 no-scrollbar">
      <TopHeader
        onOpenNotifications={onOpenNotifications}
        onOpenProfile={onOpenProfile}
      />

      <div className="px-5 pt-1">
        <div className="relative inline-block">
          <Select
            value={selectedArea}
            onValueChange={setSelectedArea}
          >
            <SelectTrigger className="h-auto w-auto gap-1 rounded-none border-0 bg-transparent p-0 text-[13px] font-medium text-[#686563] shadow-none focus:ring-0 focus-visible:ring-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="start" className="w-56">
              {COMPANY_INFO.serviceAreas.map((area) => (
                <SelectItem key={area} value={area}>
                  {area}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <h1 className="mt-1 text-[28px] font-medium leading-[1.15] tracking-[-0.01em] text-[#111111]">
          Available Rides
        </h1>
        <p className="mt-1 text-[13px] text-[#6E6E6E] tabular-nums">
          {filteredVehicles.length} vehicles · Chauffeur included
        </p>
      </div>

      <div className="mt-4 flex items-center gap-2.5 px-5">
        <div className="flex h-11 flex-1 items-center gap-2.5 rounded-full border border-black/[0.06] bg-white px-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <SearchIcon className="h-4 w-4 shrink-0 text-[#77716D]" />
          <Input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search sedan, SUV, van..."
            aria-label="Search vehicles"
            className="h-auto w-full border-0 bg-transparent px-0 py-0 text-[13px] shadow-none focus-visible:ring-0"
          />
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setShowFilters((visible) => !visible)}
          aria-label="Toggle passenger filters"
          aria-expanded={showFilters}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/[0.06] bg-white text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors duration-150 hover:bg-[#F5F3F0]"
        >
          <SlidersIcon className="h-4 w-4" />
        </Button>
      </div>

      <div className="mt-3.5 px-5">
        <Tabs value={activeFleetTab} onValueChange={setActiveFleetTab}>
          <TabsList className="grid w-full grid-cols-3 border border-black/[0.06] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            {FLEET_TABS.map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="py-2 text-[11.5px] font-medium"
              >
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {showFilters && (
        <div className="mt-2.5 flex items-center gap-2 overflow-x-auto px-5 no-scrollbar">
          <div
            title="Published fares are calculated per trip, not per day."
            className="flex shrink-0 items-center gap-1 rounded-full border border-black/[0.06] bg-white px-3 py-1.5 text-[11px] font-medium text-[#383634]"
          >
            <span>$25–$180/day</span>
            <ChevronDownIcon className="h-3 w-3" />
          </div>
          <div
            title="NG Town Car vehicles are chauffeur-driven."
            className="flex shrink-0 items-center gap-1 rounded-full border border-black/[0.06] bg-white px-3 py-1.5 text-[11px] font-medium text-[#383634]"
          >
            <span>Automatic</span>
            <ChevronDownIcon className="h-3 w-3" />
          </div>
          <div className="shrink-0">
            <Select value={vehicleType} onValueChange={setVehicleType}>
              <SelectTrigger className="h-auto w-auto gap-1 rounded-full border border-black/[0.06] bg-white px-3 py-1.5 text-[11px] font-medium text-[#383634] shadow-none focus-visible:ring-0">
                <SelectValue placeholder="Vehicle type" />
              </SelectTrigger>
              <SelectContent align="start">
                {VEHICLE_TYPES.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type === 'All' ? 'All vehicles' : type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      <section className="mt-5 px-5">
        <div className="mb-2.5 flex items-baseline justify-between">
          <h2 className="text-[15px] font-semibold text-[#111111]">
            Featured Vehicle
          </h2>
          <span className="text-[12px] text-[#6E6E6E] tabular-nums">
            {filteredVehicles.length} available
          </span>
        </div>

        {featuredVehicle ? (
          <VehicleCard
            vehicle={featuredVehicle}
            displayName={
              featuredVehicle.id === 'town-car-sedan'
                ? 'Sedan'
                : featuredVehicle.name
            }
            displayRate={
              featuredVehicle.id === 'town-car-sedan' ? '$45/day' : undefined
            }
            isFavorite={favorites.includes(featuredVehicle.id)}
            onToggleFavorite={onToggleFavorite}
            onSelect={onSelectVehicle}
            onQuickBook={handleQuickBook}
          />
        ) : (
          <Card className="rounded-2xl border border-black/[0.06] px-5 py-8 text-center text-[13px] text-[#6E6E6E] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            No vehicles match your search. Try another name or passenger filter.
          </Card>
        )}
      </section>

      {moreVehicles.length > 0 && (
        <section className="mt-5 px-5">
          <div className="mb-2.5 flex items-baseline justify-between">
            <div>
              <h2 className="text-[15px] font-semibold text-[#111111]">
                More To Explore
              </h2>
              <p className="text-[11px] text-[#77716D]">
                Chauffeur rides for Seattle and beyond
              </p>
            </div>
            <Button
              type="button"
              variant="link"
              size="sm"
              onClick={onGoServices}
              className="h-auto p-0 text-[11px] font-semibold text-[#111111]"
            >
              View all
            </Button>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar @2xl:grid @2xl:grid-cols-3 @2xl:overflow-visible">
            {moreVehicles.map((vehicle) => (
              <Button
                key={vehicle.id}
                type="button"
                variant="ghost"
                onClick={() => onSelectVehicle(vehicle)}
                className="h-auto w-40 shrink-0 flex-col items-stretch whitespace-normal rounded-[22px] bg-white p-2.5 text-left shadow-[0_4px_18px_rgba(0,0,0,0.03)] @2xl:w-full"
              >
                <div className="h-20 overflow-hidden rounded-[16px] bg-[#F5F3F0] @2xl:h-28">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2 truncate text-[12px] font-semibold text-[#111111]">
                  {vehicle.name}
                </p>
                <p className="mt-0.5 text-[10.5px] text-[#6E6E6E]">
                  {vehicle.passengers} · {vehicle.startingFrom}
                </p>
              </Button>
            ))}
          </div>
        </section>
      )}

      <section className="mt-5 px-5">
        <div className="mb-2.5 flex items-baseline justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-[#111111]">
              Popular Services
            </h2>
            <p className="text-[11px] text-[#77716D]">
              {COMPANY_INFO.tagline}
            </p>
          </div>
          <Button
            type="button"
            variant="link"
            size="sm"
            onClick={onGoServices}
            className="h-auto p-0 text-[11px] font-semibold text-[#111111]"
          >
            View all
          </Button>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-1 snap-x snap-mandatory no-scrollbar @2xl:grid @2xl:grid-cols-4 @2xl:overflow-visible">
          {SERVICES.slice(0, 4).map((service) => (
            <Button
              key={service.id}
              type="button"
              variant="ghost"
              onClick={() => onStartBooking({ serviceId: service.id })}
              className="h-auto w-[calc((100%-12px)/2)] shrink-0 snap-start flex-col items-stretch whitespace-normal rounded-[22px] border border-black/[0.06] bg-white p-2.5 text-left shadow-[0_1px_2px_rgba(0,0,0,0.04)] @2xl:w-full"
            >
              <div className="h-20 overflow-hidden rounded-[16px] bg-[#F5F3F0] @2xl:h-24">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-2 truncate text-[12px] font-semibold text-[#111111]">
                {service.shortTitle}
              </p>
              <p className="mt-0.5 truncate text-[10.5px] text-[#6E6E6E]">
                {service.badge}
              </p>
            </Button>
          ))}
        </div>
      </section>

      <section className="mx-5 mt-5 rounded-3xl border border-black/[0.06] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[12px] font-medium text-[#77716D]">
              24/7 Dispatch Support
            </p>
            <p className="mt-0.5 text-[15px] font-semibold text-[#111111] tabular-nums">
              {COMPANY_INFO.phone}
            </p>
            <p className="text-[11px] text-[#6E6E6E]">
              {COMPANY_INFO.address} · {COMPANY_INFO.email}
            </p>
          </div>
          <a
            href={COMPANY_INFO.phoneHref}
            aria-label={`Call ${COMPANY_INFO.phone}`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white"
          >
            <PhoneIcon className="h-4 w-4" />
          </a>
        </div>
        <a
          href={COMPANY_INFO.bookingPortal}
          target="_blank"
          rel="noreferrer"
          className="mt-3 flex h-10 items-center justify-between rounded-full bg-[#F5F3F0] px-4 text-[11.5px] font-semibold text-[#111111]"
        >
          <span>Book with NG Town Car</span>
          <span className="flex items-center gap-1">
            Online <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </span>
        </a>
      </section>

      <div className="mx-5 mb-5 mt-3 flex items-center gap-2 text-[10.5px] text-[#77716D]">
        <MapPinIcon className="h-3.5 w-3.5 shrink-0" />
        <span>{COMPANY_INFO.experience}</span>
      </div>
    </div>
  );
}
