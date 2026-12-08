import { useState } from 'react';
import BottomNav from './components/BottomNav';
import { PhoneIcon, PlaneIcon, XIcon } from './components/Icons';
import SmartphoneFrame from './components/SmartphoneFrame';
import { COMPANY_INFO, SERVICES, VEHICLES } from './data/ngtowncarData';
import { Button } from './components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from './components/ui/dialog';
import BookingFlowScreen from './screens/BookingFlowScreen';
import BookingsScreen from './screens/BookingsScreen';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import ServicesScreen from './screens/ServicesScreen';
import VehicleDetailScreen from './screens/VehicleDetailScreen';

const INITIAL_BOOKINGS = [
  {
    id: 'NG-841209',
    status: 'Completed',
    service: SERVICES[0],
    vehicle: VEHICLES[1],
    pickupLocation: 'Sea-Tac Airport (SEA)',
    dropoffLocation: 'Bellevue Downtown (98005)',
    pickupDate: '2026-11-18',
    pickupTime: '14:30',
    passengers: 3,
    luggageNotes: '3 suitcases',
    specialRequirements: '',
    customer: {
      fullName: 'Guest Traveler',
      email: 'traveler@example.com',
      phone: '(206) 555-0148',
    },
    fare: {
      totalBeforeGratuity: 90,
    },
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [bookingDraft, setBookingDraft] = useState(null);
  const [favorites, setFavorites] = useState(['luxury-suv-5']);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [showDispatchModal, setShowDispatchModal] = useState(false);

  const [profile, setProfile] = useState({
    name: 'Guest Traveler',
    email: 'traveler@example.com',
    phone: '(206) 555-0148',
  });

  const handleToggleFavorite = (vehicleId) => {
    setFavorites((prev) =>
      prev.includes(vehicleId)
        ? prev.filter((id) => id !== vehicleId)
        : [...prev, vehicleId]
    );
  };

  const handleStartBooking = (draft = {}) => {
    setSelectedVehicle(null);
    setBookingDraft(draft);
  };

  const handleConfirmBooking = (newBooking) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleCancelBooking = (bookingId) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'Cancelled' } : b))
    );
  };

  const upcomingCount = bookings.filter(
    (b) => b.status === 'Prototype Request' || b.status === 'Upcoming'
  ).length;

  return (
    <SmartphoneFrame>
      {bookingDraft ? (
        <BookingFlowScreen
          initialDraft={bookingDraft}
          profile={profile}
          onBack={() => setBookingDraft(null)}
          onConfirmBooking={handleConfirmBooking}
          onViewBookings={() => {
            setBookingDraft(null);
            setActiveTab('bookings');
          }}
        />
      ) : selectedVehicle ? (
        <VehicleDetailScreen
          vehicle={selectedVehicle}
          isFavorite={favorites.includes(selectedVehicle.id)}
          onToggleFavorite={handleToggleFavorite}
          onBack={() => setSelectedVehicle(null)}
          onBookVehicle={(v) =>
            handleStartBooking({
              vehicleId: v.id,
              serviceId: 'seattle-airport',
            })
          }
        />
      ) : (
        <>
          {activeTab === 'home' && (
            <HomeScreen
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onSelectVehicle={(v) => setSelectedVehicle(v)}
              onStartBooking={handleStartBooking}
              onGoServices={() => setActiveTab('services')}
              onOpenProfile={() => setActiveTab('profile')}
              onOpenNotifications={() => setShowDispatchModal(true)}
            />
          )}

          {activeTab === 'services' && (
            <ServicesScreen
              onStartBooking={handleStartBooking}
              onOpenProfile={() => setActiveTab('profile')}
              onOpenNotifications={() => setShowDispatchModal(true)}
            />
          )}

          {activeTab === 'bookings' && (
            <BookingsScreen
              bookings={bookings}
              onCancelBooking={handleCancelBooking}
              onStartNewBooking={() => handleStartBooking({})}
              onOpenProfile={() => setActiveTab('profile')}
              onOpenNotifications={() => setShowDispatchModal(true)}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileScreen
              profile={profile}
              onUpdateProfile={setProfile}
              onGoBookings={() => setActiveTab('bookings')}
              onSelectSavedLocation={(loc) =>
                handleStartBooking({ pickupLocation: loc })
              }
              onLogout={() => setActiveTab('home')}
              onOpenNotifications={() => setShowDispatchModal(true)}
            />
          )}

          <BottomNav
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            bookingCount={upcomingCount}
          />
        </>
      )}

      {/* 24/7 Dispatch & Flight Tracking Notification Sheet */}
      <Dialog open={showDispatchModal} onOpenChange={setShowDispatchModal}>
        <DialogContent className="top-auto bottom-3 left-1/2 w-[calc(100%-24px)] max-w-[358px] translate-x-[-50%] translate-y-0 rounded-[28px] border border-black/[0.06] p-5 shadow-2xl md:bottom-auto md:top-1/2 md:translate-y-[-50%]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <PlaneIcon className="h-4 w-4 text-[#111111]" />
                <DialogTitle className="text-[15px] font-semibold text-[#111111]">
                  24/7 Dispatch &amp; Flight Tracking
                </DialogTitle>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setShowDispatchModal(false)}
                className="h-8 w-8 rounded-full bg-[#F5F3F0] p-0"
              >
                <XIcon className="h-4 w-4" />
              </Button>
            </div>

            <DialogDescription className="mt-3 text-[12.5px] leading-relaxed text-[#6E6E6E]">
              NG Town Car operates 24/7 across Seattle, Sea-Tac Airport, Bellevue,
              Bothell, Sammamish, and Lynnwood.
              <br />
              <br />
              For Sea-Tac arrivals, our chauffeurs track your flight in real time
              and adjust automatically for 1–2 hour delays.
            </DialogDescription>

            <div className="mt-4 flex gap-2">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#0D0D0D] text-[13px] font-semibold text-white"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>Call {COMPANY_INFO.phone}</span>
              </a>
            </div>
        </DialogContent>
      </Dialog>
    </SmartphoneFrame>
  );
}
