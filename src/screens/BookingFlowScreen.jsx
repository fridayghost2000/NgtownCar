import { useMemo, useState } from 'react';
import { DetailHeader } from '../components/Header';
import {
  ArrowUpRightIcon,
  CheckIcon,
  MapPinIcon,
  MinusIcon,
  PlaneIcon,
  PlusIcon,
  ShieldCheckIcon,
  UsersIcon,
} from '../components/Icons';
import {
  calculateVerifiedFare,
  COMPANY_INFO,
  SEATAC_ZONES,
  SERVICES,
  VEHICLES,
} from '../data/ngtowncarData';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Checkbox } from '../components/ui/checkbox';
import { DatePicker } from '../components/ui/date-picker';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { TimePicker } from '../components/ui/time-picker';

export default function BookingFlowScreen({
  initialDraft,
  profile,
  onBack,
  onConfirmBooking,
  onViewBookings,
}) {
  const [step, setStep] = useState(1); // 1 = Trip & Vehicle, 2 = Summary & Customer Info, 3 = Confirmed Modal
  const [serviceId, setServiceId] = useState(initialDraft?.serviceId || 'seattle-airport');
  const [vehicleId, setVehicleId] = useState(initialDraft?.vehicleId || 'town-car-sedan');
  const [pickupLocation, setPickupLocation] = useState(
    initialDraft?.pickupLocation || 'Sea-Tac Airport (SEA)'
  );
  const [dropoffLocation, setDropoffLocation] = useState(
    initialDraft?.dropoffLocation || 'Downtown Seattle (98101)'
  );
  const [seatacZoneId, setSeatacZoneId] = useState(initialDraft?.seatacZoneId || '98101');
  const [isVancouverTrip, setIsVancouverTrip] = useState(false);
  const [pickupDate, setPickupDate] = useState(initialDraft?.pickupDate || '2026-12-10');
  const [pickupTime, setPickupTime] = useState(initialDraft?.pickupTime || '10:00');
  const [passengers, setPassengers] = useState(initialDraft?.passengers || 2);
  const [luggageNotes, setLuggageNotes] = useState('');
  const [specialRequirements, setSpecialRequirements] = useState('');

  // Customer info
  const [fullName, setFullName] = useState(profile?.name || '');
  const [email, setEmail] = useState(profile?.email || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [bookingNotes, setBookingNotes] = useState('');
  const [errors, setErrors] = useState({});
  const [createdBooking, setCreatedBooking] = useState(null);

  const selectedService = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];
  const selectedVehicle = VEHICLES.find((v) => v.id === vehicleId) || VEHICLES[0];

  const isAirportService =
    serviceId === 'seattle-airport' || serviceId === 'airport-suv-bothell';

  const fare = useMemo(
    () =>
      calculateVerifiedFare({
        serviceId,
        vehicleId,
        seatacZoneId,
        pickupTime,
        isVancouverTrip,
      }),
    [serviceId, vehicleId, seatacZoneId, pickupTime, isVancouverTrip]
  );

  const handleVehicleChange = (v) => {
    setVehicleId(v.id);
    if (passengers > v.maxPassengers) {
      setPassengers(v.maxPassengers);
    }
  };

  const validateStep1 = () => {
    const nextErrors = {};
    if (!pickupLocation.trim()) nextErrors.pickupLocation = 'Pickup location is required.';
    if (!dropoffLocation.trim()) nextErrors.dropoffLocation = 'Drop-off location is required.';
    if (!pickupDate) nextErrors.pickupDate = 'Select a pickup date.';
    if (!pickupTime) nextErrors.pickupTime = 'Select a pickup time.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStep2 = () => {
    const nextErrors = {};
    if (!fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!email.trim() || !email.includes('@')) {
      nextErrors.email = 'Valid email address is required.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Valid phone number is required.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleContinueToSummary = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    if (!validateStep2()) return;

    const refCode = `NG-${Math.floor(100000 + Math.random() * 900000)}`;
    const newBooking = {
      id: refCode,
      status: 'Prototype Request',
      service: selectedService,
      vehicle: selectedVehicle,
      pickupLocation,
      dropoffLocation,
      pickupDate,
      pickupTime,
      passengers,
      luggageNotes,
      specialRequirements,
      customer: { fullName, email, phone, bookingNotes },
      fare,
      createdAt: new Date().toISOString(),
    };

    onConfirmBooking(newBooking);
    setCreatedBooking(newBooking);
    setStep(3);
  };

  return (
    <div className="relative flex h-full flex-col bg-[#F5F3EF]">
      <DetailHeader
        title={step === 1 ? 'Book Chauffeur' : 'Summary & Details'}
        onBack={() => (step === 2 ? setStep(1) : onBack())}
      />

      {/* Stepper Indicator */}
      <div className="px-5 pb-3">
        <div className="flex items-center gap-2">
          <div className="h-1.5 flex-1 rounded-full bg-[#0D0D0D]" />
          <div
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              step >= 2 ? 'bg-[#0D0D0D]' : 'bg-[#DEDAD3]'
            }`}
          />
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-28">
        {step === 1 && (
          <div className="space-y-4">
            {/* Service Selection */}
            <Card className="rounded-[24px] border-0 bg-white p-4 shadow-[0_4px_18px_rgba(0,0,0,0.03)]">
              <Label
                htmlFor="transportation-service"
                id="transportation-service-label"
                className="text-[12px] font-semibold text-[#111111]"
              >
                Transportation Service
              </Label>
              <Select
                value={serviceId}
                onValueChange={setServiceId}
              >
                <SelectTrigger
                  id="transportation-service"
                  aria-labelledby="transportation-service-label"
                  className="mt-2 h-11 rounded-2xl border-0 bg-[#F5F3F0] px-3.5 text-[13px] font-medium shadow-none"
                >
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent align="start">
                  {SERVICES.map((service) => (
                    <SelectItem key={service.id} value={service.id}>
                      {service.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Card>

            {/* Vehicle Selection */}
            <Card className="rounded-[24px] border-0 bg-white p-4 shadow-[0_4px_18px_rgba(0,0,0,0.03)]">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-[#111111]">
                  Select Vehicle Tier
                </span>
                <span className="text-[11px] text-[#6E6E6E]">Chauffeur included</span>
              </div>

              <div className="mt-2.5 grid grid-cols-1 gap-2 @2xl:grid-cols-2 @2xl:gap-2.5">
                {VEHICLES.map((v) => {
                  const active = v.id === vehicleId;
                  return (
                    <Button
                      key={v.id}
                      type="button"
                      variant="ghost"
                      aria-pressed={active}
                      onClick={() => handleVehicleChange(v)}
                      className={`flex h-auto w-full items-center gap-3 whitespace-normal rounded-2xl p-2.5 text-left transition-all ${
                        active
                          ? 'bg-[#0D0D0D] text-white hover:bg-[#1A1A1A] hover:text-white'
                          : 'bg-[#F5F3F0] text-[#111111] hover:bg-[#ECE9E3]'
                      }`}
                    >
                      <img
                        src={v.image}
                        alt={v.name}
                        className="h-12 w-16 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <p className="truncate text-[12.5px] font-semibold leading-tight">
                          {v.name}
                        </p>
                        <p
                          className={`truncate text-[11px] leading-tight ${
                            active ? 'text-white/75' : 'text-[#6E6E6E]'
                          }`}
                        >
                          {v.passengers} · {v.rateLabel}
                        </p>
                      </div>
                      <span className="shrink-0 pr-1 text-[12.5px] font-semibold tabular-nums">
                        {v.startingFrom}
                      </span>
                    </Button>
                  );
                })}
              </div>
            </Card>

            {/* Route & Flat-Rate Zone */}
            <Card className="space-y-3 rounded-[24px] border-0 bg-white p-4 shadow-[0_4px_18px_rgba(0,0,0,0.03)]">
              <span className="text-[12px] font-semibold text-[#111111]">
                Route &amp; Schedule
              </span>

              <div>
                <div className="flex items-center gap-2.5 rounded-2xl bg-[#F5F3F0] px-3.5 py-2.5">
                  <MapPinIcon className="h-4 w-4 shrink-0 text-[#111111]" />
                  <Input
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    placeholder="Pickup address or Sea-Tac Airport"
                    className="h-auto w-full border-0 bg-transparent px-0 py-0 text-[13px] font-medium shadow-none focus-visible:ring-0"
                  />
                </div>
                {errors.pickupLocation && (
                  <p className="mt-1 text-[11px] text-[#F04438]">
                    {errors.pickupLocation}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center gap-2.5 rounded-2xl bg-[#F5F3F0] px-3.5 py-2.5">
                  <PlaneIcon className="h-4 w-4 shrink-0 text-[#6E6E6E]" />
                  <Input
                    value={dropoffLocation}
                    onChange={(e) => setDropoffLocation(e.target.value)}
                    placeholder="Drop-off address or destination"
                    className="h-auto w-full border-0 bg-transparent px-0 py-0 text-[13px] font-medium shadow-none focus-visible:ring-0"
                  />
                </div>
                {errors.dropoffLocation && (
                  <p className="mt-1 text-[11px] text-[#F04438]">
                    {errors.dropoffLocation}
                  </p>
                )}
              </div>

              {isAirportService && !isVancouverTrip && (
                <div>
                  <Label className="text-[11px] font-semibold text-[#6E6E6E]">
                    Sea-Tac Flat-Rate City / ZIP Zone (Optional)
                  </Label>
                  <Select
                    value={seatacZoneId || 'custom'}
                    onValueChange={(zId) => {
                      setSeatacZoneId(zId === 'custom' ? '' : zId);
                      const z = SEATAC_ZONES.find((item) => item.id === zId);
                      if (z) setDropoffLocation(z.label);
                    }}
                  >
                    <SelectTrigger className="mt-1 h-10 rounded-2xl border-0 bg-[#F5F3F0] px-3.5 text-[12.5px] font-medium shadow-none">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent align="start">
                      <SelectItem value="custom">Custom / Request Quote</SelectItem>
                    {SEATAC_ZONES.map((z) => (
                      <SelectItem key={z.id} value={z.id}>
                        {z.label} — ${z.baseRate} base
                      </SelectItem>
                    ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="flex items-center justify-between rounded-2xl bg-[#F5F3F0] px-3.5 py-2.5 text-[12.5px]">
                <Label htmlFor="vancouver-trip" className="font-medium text-[#111111]">
                  Cross-border trip to Vancouver, BC
                </Label>
                <Checkbox
                  id="vancouver-trip"
                  checked={isVancouverTrip}
                  onCheckedChange={(checked) => setIsVancouverTrip(checked === true)}
                  className="h-4 w-4"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <Label className="text-[11px] text-[#6E6E6E]">Pickup Date</Label>
                  <DatePicker
                    value={pickupDate}
                    onChange={setPickupDate}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label className="text-[11px] text-[#6E6E6E]">Pickup Time</Label>
                  <TimePicker
                    value={pickupTime}
                    onChange={setPickupTime}
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Passengers Stepper */}
              <div className="flex items-center justify-between rounded-2xl bg-[#F5F3F0] px-3.5 py-2.5">
                <div className="flex items-center gap-2">
                  <UsersIcon className="h-4 w-4 text-[#111111]" />
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#111111]">
                      Passengers
                    </p>
                    <p className="text-[10.5px] text-[#6E6E6E]">
                      Max {selectedVehicle.maxPassengers} for {selectedVehicle.category}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => setPassengers((p) => Math.max(1, p - 1))}
                    className="h-7 w-7 rounded-full border-0 bg-white p-0 text-[#111111] shadow-sm hover:bg-[#ECE9E3]"
                  >
                    <MinusIcon className="h-3.5 w-3.5" />
                  </Button>
                  <span className="w-5 text-center text-[13.5px] font-bold">
                    {passengers}
                  </span>
                  <Button
                    type="button"
                    size="icon"
                    onClick={() =>
                      setPassengers((p) =>
                        Math.min(selectedVehicle.maxPassengers, p + 1)
                      )
                    }
                    className="h-7 w-7 rounded-full p-0"
                  >
                    <PlusIcon className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              <Input
                value={luggageNotes}
                onChange={(e) => setLuggageNotes(e.target.value)}
                placeholder="Luggage count or sizes (optional)"
                className="h-10 rounded-2xl border-0 bg-[#F5F3F0] px-3.5 py-2.5 text-[12.5px] shadow-none focus-visible:ring-2"
              />

              <Textarea
                rows={2}
                value={specialRequirements}
                onChange={(e) => setSpecialRequirements(e.target.value)}
                placeholder="Flight number, child seat request, or special notes..."
                className="min-h-16 resize-none rounded-2xl border-0 bg-[#F5F3F0] px-3.5 py-2.5 text-[12.5px] shadow-none focus-visible:ring-2"
              />
            </Card>
          </div>
        )}

        {step === 2 && (
          <form id="customer-booking-form" onSubmit={handleSubmitBooking} className="space-y-4">
            {/* Fare Estimate / Summary Card */}
            <Card className="rounded-3xl border border-black/[0.06] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <div className="flex items-center gap-3">
                <img
                  src={selectedVehicle.image}
                  alt={selectedVehicle.name}
                  className="h-14 w-20 rounded-2xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[11.5px] font-medium text-[#6E6E6E]">
                    {selectedService.shortTitle}
                  </p>
                  <h2 className="truncate text-[15px] font-semibold text-[#111111]">
                    {selectedVehicle.name}
                  </h2>
                  <p className="text-[11.5px] text-[#6E6E6E] tabular-nums">
                    {pickupDate} · {pickupTime} · {passengers} pax
                  </p>
                </div>
              </div>

              <div className="mt-3.5 space-y-1.5 rounded-2xl bg-[#F5F3F0] p-3 text-[12px]">
                <p className="text-[#6E6E6E]">
                  <span className="font-semibold text-[#111111]">From:</span>{' '}
                  {pickupLocation}
                </p>
                <p className="text-[#6E6E6E]">
                  <span className="font-semibold text-[#111111]">To:</span>{' '}
                  {dropoffLocation}
                </p>
              </div>

              {/* Verified Fare Breakdown OR Request Quote */}
              {fare ? (
                <div className="mt-3.5 border-t border-[#ECE9E3] pt-3.5">
                  <div className="flex justify-between text-[12.5px] text-[#6E6E6E]">
                    <span>{fare.baseLabel}</span>
                    <span className="font-semibold text-[#111111]">
                      ${fare.baseAmount}
                    </span>
                  </div>
                  {fare.vehicleAddon > 0 && (
                    <div className="mt-1.5 flex justify-between text-[12.5px] text-[#6E6E6E]">
                      <span>{fare.vehicleAddonLabel}</span>
                      <span className="font-semibold text-[#111111]">
                        +${fare.vehicleAddon}
                      </span>
                    </div>
                  )}
                  {fare.lateNightFee > 0 && (
                    <div className="mt-1.5 flex justify-between text-[12.5px] text-[#6E6E6E]">
                      <span>Late-night / early-AM (11 PM – 5 AM)</span>
                      <span className="font-semibold text-[#111111]">
                        +${fare.lateNightFee}
                      </span>
                    </div>
                  )}
                  <div className="mt-3 flex items-baseline justify-between border-t border-[#ECE9E3] pt-2.5">
                    <span className="text-[13.5px] font-semibold text-[#111111]">
                      Estimated Total
                    </span>
                    <span className="text-[20px] font-bold text-[#111111]">
                      ${fare.totalBeforeGratuity}
                    </span>
                  </div>
                  <ul className="mt-2 space-y-0.5 text-[10.5px] text-[#6E6E6E]">
                    {fare.notes.map((n) => (
                      <li key={n}>• {n}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="mt-3.5 rounded-2xl bg-[#F5F3F0] p-3.5">
                  <p className="text-[13px] font-semibold text-[#111111]">
                    Request Custom Quote
                  </p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-[#6E6E6E]">
                    An exact published flat rate does not apply to this custom route or
                    vehicle selection. Submit your details below to request a quote from{' '}
                    {COMPANY_INFO.name} ({COMPANY_INFO.phone}).
                  </p>
                </div>
              )}
            </Card>

            {/* Customer Information Form */}
            <Card className="space-y-3 rounded-[26px] border-0 bg-white p-4 shadow-[0_4px_18px_rgba(0,0,0,0.03)]">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-semibold text-[#111111]">
                  Passenger Contact Info
                </span>
                <ShieldCheckIcon className="h-4 w-4 text-[#111111]" />
              </div>

              <div>
                <Input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name *"
                  className="h-11 rounded-2xl border-0 bg-[#F5F3F0] px-3.5 py-3 text-[13px] shadow-none focus-visible:ring-2"
                />
                {errors.fullName && (
                  <p className="mt-1 text-[11px] text-[#F04438]">{errors.fullName}</p>
                )}
              </div>

              <div>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address *"
                  className="h-11 rounded-2xl border-0 bg-[#F5F3F0] px-3.5 py-3 text-[13px] shadow-none focus-visible:ring-2"
                />
                {errors.email && (
                  <p className="mt-1 text-[11px] text-[#F04438]">{errors.email}</p>
                )}
              </div>

              <div>
                <Input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number *"
                  className="h-11 rounded-2xl border-0 bg-[#F5F3F0] px-3.5 py-3 text-[13px] shadow-none focus-visible:ring-2"
                />
                {errors.phone && (
                  <p className="mt-1 text-[11px] text-[#F04438]">{errors.phone}</p>
                )}
              </div>

              <Textarea
                rows={2}
                value={bookingNotes}
                onChange={(e) => setBookingNotes(e.target.value)}
                placeholder="Additional booking notes (optional)"
                className="min-h-16 resize-none rounded-2xl border-0 bg-[#F5F3F0] px-3.5 py-2.5 text-[12.5px] shadow-none focus-visible:ring-2"
              />
            </Card>
          </form>
        )}
      </div>

      {/* Bottom Sticky Action */}
      {step < 3 && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#F5F3EF] via-[#F5F3EF] to-transparent px-5 pb-5 pt-4">
          {step === 1 ? (
            <Button
              key="step1-continue-btn"
              type="button"
              variant="default"
              onClick={handleContinueToSummary}
              className="flex h-14 w-full items-center justify-between rounded-full bg-[#0D0D0D] pl-6 pr-2 text-white shadow-[0_12px_28px_rgba(0,0,0,0.22)] transition-transform active:scale-[0.98]"
            >
              <span className="text-[14.5px] font-semibold">
                {fare ? `Review Fare ($${fare.totalBeforeGratuity})` : 'Review & Request Quote'}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#262626]">
                <ArrowUpRightIcon className="h-4 w-4" />
              </span>
            </Button>
          ) : (
            <Button
              key="step2-submit-btn"
              type="button"
              variant="default"
              onClick={handleSubmitBooking}
              className="flex h-14 w-full items-center justify-between rounded-full bg-[#0D0D0D] pl-6 pr-2 text-white shadow-[0_12px_28px_rgba(0,0,0,0.22)] transition-transform active:scale-[0.98]"
            >
              <span className="text-[14.5px] font-semibold">
                {fare ? 'Confirm Booking Request' : 'Submit Quote Request'}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#262626]">
                <CheckIcon className="h-4 w-4" />
              </span>
            </Button>
          )}
        </div>
      )}

      {/* Confirmation Sheet Modal (Exact Reference 1 3rd Image Style) */}
      <Dialog
        open={step === 3 && Boolean(createdBooking)}
        onOpenChange={(open) => {
          if (!open) onViewBookings();
        }}
      >
        {createdBooking && (
          <DialogContent className="top-auto bottom-3 left-1/2 w-[calc(100%-24px)] max-w-[358px] translate-x-[-50%] translate-y-0 rounded-[28px] border border-black/[0.06] px-6 pb-7 pt-7 text-center shadow-[0_-12px_40px_rgba(0,0,0,0.18)] md:bottom-auto md:top-1/2 md:translate-y-[-50%]">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#0D0D0D] text-white">
              <CheckIcon className="h-7 w-7" />
            </div>

            <DialogTitle className="mt-5 text-[22px] font-semibold tracking-tight text-[#111111]">
              Booking Confirmed
            </DialogTitle>
            <DialogDescription className="mt-1.5 text-[13px] text-[#6E6E6E]">
              Your {createdBooking.vehicle.name} request is saved.
              <br />
              Pickup · {createdBooking.pickupDate}, {createdBooking.pickupTime}
            </DialogDescription>

            <div className="mt-4 rounded-2xl bg-[#F5F3F0] p-3 text-left text-[11.5px] text-[#6E6E6E]">
              <p className="font-semibold text-[#111111]">
                Prototype Reference: {createdBooking.id}
              </p>
              <p className="mt-0.5">
                {createdBooking.pickupLocation} → {createdBooking.dropoffLocation}
              </p>
              <p className="mt-1 text-[10.5px] text-[#6E6E6E]">
                Note: This is an interactive UI prototype. No live dispatch or payment
                has been submitted. For immediate dispatch, call {COMPANY_INFO.phone}.
              </p>
            </div>

            <Button
              type="button"
              variant="default"
              onClick={onViewBookings}
              className="mt-5 flex h-13 w-full items-center justify-center rounded-full bg-[#0D0D0D] text-[14px] font-semibold text-white transition-transform active:scale-[0.98]"
            >
              View booking
            </Button>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
