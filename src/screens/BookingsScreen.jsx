import { useState } from 'react';
import { TopHeader } from '../components/Header';
import { ArrowUpRightIcon, CalendarIcon, MapPinIcon, XIcon } from '../components/Icons';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '../components/ui/dialog';
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs';

export default function BookingsScreen({
  bookings,
  onCancelBooking,
  onStartNewBooking,
  onOpenProfile,
  onOpenNotifications,
}) {
  const [tab, setTab] = useState('upcoming');
  const [selectedBooking, setSelectedBooking] = useState(null);

  const upcomingBookings = bookings.filter(
    (b) => b.status === 'Prototype Request' || b.status === 'Upcoming'
  );
  const previousBookings = bookings.filter(
    (b) => b.status === 'Completed' || b.status === 'Cancelled'
  );

  const list = tab === 'upcoming' ? upcomingBookings : previousBookings;

  return (
    <div className="relative flex-1 overflow-y-auto no-scrollbar pb-24">
      <TopHeader
        onOpenNotifications={onOpenNotifications}
        onOpenProfile={onOpenProfile}
      />

      <div className="px-5 pt-1">
        <h1 className="text-[28px] font-semibold leading-tight tracking-tight text-[#111111]">
          My Bookings
        </h1>
        <p className="mt-0.5 text-[13px] text-[#6E6E6E]">
          Manage your chauffeur reservations &amp; requests
        </p>
      </div>

      {/* Segmented Control */}
      <div className="mt-4 px-5">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="grid w-full grid-cols-2 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
            <TabsTrigger value="upcoming" className="py-2 text-[12.5px] font-semibold">
              Upcoming ({upcomingBookings.length})
            </TabsTrigger>
            <TabsTrigger value="previous" className="py-2 text-[12.5px] font-semibold">
              Previous ({previousBookings.length})
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* List */}
      <div className="mt-4 grid grid-cols-1 gap-3.5 px-5 @2xl:grid-cols-2">
        {list.length === 0 ? (
          <Card className="rounded-[28px] border-0 p-7 text-center shadow-[0_4px_20px_rgba(0,0,0,0.03)] @2xl:col-span-2">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F5F3F0] text-[#111111]">
              <CalendarIcon className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-[16px] font-semibold text-[#111111]">
              No {tab} bookings
            </h2>
            <p className="mt-1 text-[12.5px] text-[#6E6E6E]">
              Reserve a private town car, SUV, or van for your next Seattle trip.
            </p>
            <Button
              type="button"
              variant="default"
              onClick={onStartNewBooking}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0D0D0D] px-5 py-2.5 text-[12.5px] font-semibold text-white"
            >
              <span>Book a Ride</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </Button>
          </Card>
        ) : (
          list.map((b) => (
            <Card
              as="article"
              key={b.id}
              className="rounded-3xl border border-black/[0.06] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
            >
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-medium text-[#6E6E6E] tabular-nums">
                  {b.id}
                </span>
                <Badge
                  variant="secondary"
                  className={`rounded-full border-0 px-2.5 py-0.5 text-[10.5px] font-semibold ${
                    b.status === 'Cancelled'
                      ? 'bg-[#FEE4E2] text-[#D92D20]'
                      : b.status === 'Completed'
                      ? 'bg-[#E6F4EA] text-[#137333]'
                      : 'bg-[#F5F3F0] text-[#111111]'
                  }`}
                >
                  {b.status}
                </Badge>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <img
                  src={b.vehicle.image}
                  alt={b.vehicle.name}
                  className="h-14 w-20 shrink-0 rounded-2xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-[14.5px] font-semibold text-[#111111]">
                    {b.vehicle.name}
                  </h3>
                  <p className="text-[12px] text-[#6E6E6E] tabular-nums">
                    {b.pickupDate} · {b.pickupTime} · {b.passengers} pax
                  </p>
                  <p className="mt-0.5 text-[12px] font-semibold text-[#111111] tabular-nums">
                    {b.fare ? `$${b.fare.totalBeforeGratuity} est.` : 'Quote Requested'}
                  </p>
                </div>
              </div>

              <div className="mt-3 rounded-2xl bg-[#F5F3F0] p-2.5 text-[11.5px] text-[#6E6E6E]">
                <div className="flex items-center gap-1.5 truncate">
                  <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#111111]" />
                  <span className="truncate">
                    {b.pickupLocation} → {b.dropoffLocation}
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setSelectedBooking(b)}
                  className="flex-1 rounded-full bg-[#F5F3F0] py-2 text-[12px] font-semibold text-[#111111] hover:bg-[#EAE7E2]"
                >
                  View Booking
                </Button>
                {b.status === 'Prototype Request' && (
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => onCancelBooking(b.id)}
                    className="rounded-full bg-[#FEE4E2] px-4 py-2 text-[12px] font-semibold text-[#D92D20]"
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </Card>
          ))
        )}
      </div>

      {/* View Booking Detail Modal */}
      <Dialog
        open={Boolean(selectedBooking)}
        onOpenChange={(open) => {
          if (!open) setSelectedBooking(null);
        }}
      >
        {selectedBooking && (
          <DialogContent className="top-auto bottom-3 left-1/2 w-[calc(100%-24px)] max-w-[358px] translate-x-[-50%] translate-y-0 rounded-[28px] border border-black/[0.06] p-5 shadow-2xl md:bottom-auto md:top-1/2 md:translate-y-[-50%]">
            <div className="flex items-center justify-between">
              <DialogTitle className="text-[16px] font-semibold text-[#111111]">
                Booking {selectedBooking.id}
              </DialogTitle>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setSelectedBooking(null)}
                className="h-8 w-8 rounded-full bg-[#F5F3F0] p-0 text-[#111111]"
              >
                <XIcon className="h-4 w-4" />
              </Button>
            </div>

            <div className="mt-4 space-y-2.5 text-[12.5px]">
              <div className="rounded-2xl bg-[#F5F3F0] p-3 space-y-1">
                <p className="font-semibold text-[#111111]">
                  {selectedBooking.service.title}
                </p>
                <p className="text-[#6E6E6E]">{selectedBooking.vehicle.name}</p>
                <p className="text-[#6E6E6E]">
                  {selectedBooking.pickupDate} at {selectedBooking.pickupTime}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F5F3F0] p-3 space-y-1">
                <p className="text-[#6E6E6E]">
                  <span className="font-semibold text-[#111111]">Pickup:</span>{' '}
                  {selectedBooking.pickupLocation}
                </p>
                <p className="text-[#6E6E6E]">
                  <span className="font-semibold text-[#111111]">Drop-off:</span>{' '}
                  {selectedBooking.dropoffLocation}
                </p>
                <p className="text-[#6E6E6E]">
                  <span className="font-semibold text-[#111111]">Passengers:</span>{' '}
                  {selectedBooking.passengers}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F5F3F0] p-3">
                <p className="font-semibold text-[#111111]">
                  {selectedBooking.fare
                    ? `Estimated Fare: $${selectedBooking.fare.totalBeforeGratuity} (excl. 20% gratuity)`
                    : 'Fare: Custom Quote Requested'}
                </p>
              </div>
            </div>

            <Button
              type="button"
              variant="default"
              onClick={() => setSelectedBooking(null)}
              className="mt-4 h-11 w-full rounded-full bg-[#0D0D0D] text-[13px] font-semibold text-white"
            >
              Close
            </Button>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
